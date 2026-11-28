const fs = require('fs');
const path = require('path');

const TARGET_STORES = [
  'gymshark.com', 'allbirds.com', 'brooklinen.com', 'glossier.com',
  'bombas.com', 'awaytravel.com', 'casper.com', 'warbyparker.com',
  'mvmt.com', 'chubbiesshorts.com', 'ruggable.com', 'tentree.com',
  'puravidabracelets.com', 'beardbrand.com', 'ridge.com', 'everlane.com',
  'rothys.com', 'cuyana.com', 'parade.com', 'outdoorvoices.com'
];

async function scanStore(domain) {
  let hasLlms = false;
  let hasJsonLd = false;
  let productCount = 0;
  let avgPrice = 0;

  try {
    const lRes = await fetch(`https://${domain}/llms.txt`);
    if (lRes.ok) {
      const txt = await lRes.text();
      if (txt.length > 50 && !txt.toLowerCase().includes('<html')) hasLlms = true;
    }
  } catch (e) {}

  try {
    const hRes = await fetch(`https://${domain}`, {
      headers: { 'User-Agent': 'Mobiapp-Proprietary-Data-Harvester/2026' }
    });
    if (hRes.ok) {
      const html = await hRes.text();
      hasJsonLd = html.toLowerCase().includes('application/ld+json');
    }
  } catch (e) {}

  try {
    const pRes = await fetch(`https://${domain}/products.json?limit=25`);
    if (pRes.ok) {
      const pJson = await pRes.json();
      const prods = pJson.products || [];
      productCount = prods.length;
      if (prods.length > 0) {
        const prices = prods
          .map(p => parseFloat((p.variants && p.variants[0] && p.variants[0].price) || 0))
          .filter(n => n > 0);
        if (prices.length > 0) {
          avgPrice = Number((prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2));
        }
      }
    }
  } catch (e) {}

  return {
    date: new Date().toISOString().split('T')[0],
    domain,
    llms_txt_active: hasLlms,
    json_ld_active: hasJsonLd,
    ai_readiness_score: (hasLlms ? 55 : 15) + (hasJsonLd ? 40 : 10),
    sample_catalog_count: productCount,
    avg_product_price_usd: avgPrice
  };
}

async function runHarvester() {
  const outDir = path.join(process.cwd(), 'public', 'datasets');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const jsonPath = path.join(outDir, 'ai-commerce-vault.json');
  const csvPath = path.join(outDir, 'ai-commerce-vault.csv');

  let existing = [];
  if (fs.existsSync(jsonPath)) {
    try { existing = JSON.parse(fs.readFileSync(jsonPath, 'utf8')); } catch (e) {}
  }

  const todayBatch = [];
  for (const store of TARGET_STORES) {
    const record = await scanStore(store);
    todayBatch.push(record);
    console.log('Harvested:', record);
  }

  const updated = [...existing, ...todayBatch].slice(-10000);
  fs.writeFileSync(jsonPath, JSON.stringify(updated, null, 2));

  const headers = 'date,domain,llms_txt_active,json_ld_active,ai_readiness_score,sample_catalog_count,avg_product_price_usd\n';
  const rows = updated
    .map(r => `${r.date},${r.domain},${r.llms_txt_active},${r.json_ld_active},${r.ai_readiness_score},${r.sample_catalog_count},${r.avg_product_price_usd}`)
    .join('\n');
  fs.writeFileSync(csvPath, headers + rows);
}

runHarvester();
