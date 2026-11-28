export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const stores = [
    'gymshark.com', 'allbirds.com', 'brooklinen.com', 'glossier.com',
    'bombas.com', 'awaytravel.com', 'casper.com', 'warbyparker.com'
  ];

  const today = new Date().toISOString().split('T');

  const results = await Promise.all(
    stores.map(async (domain) => {
      let hasLlms = false;
      let hasJsonLd = false;
      try {
        const lRes = await fetch(`https://${domain}/llms.txt`);
        if (lRes.ok) {
          const txt = await lRes.text();
          if (txt.length > 50 && !txt.toLowerCase().includes('<html')) hasLlms = true;
        }
      } catch (e) {}

      try {
        const hRes = await fetch(`https://${domain}`, {
          headers: { 'User-Agent': 'Mobiapp-Proprietary-Data-Oracle/2026' }
        });
        if (hRes.ok) {
          const html = await hRes.text();
          hasJsonLd = html.toLowerCase().includes('application/ld+json');
        }
      } catch (e) {}

      return {
        date: today,
        domain,
        llms_txt_active: hasLlms,
        json_ld_active: hasJsonLd,
        ai_readiness_score: (hasLlms ? 55 : 15) + (hasJsonLd ? 40 : 10)
      };
    })
  );

  return res.status(200).json({
    success: true,
    dataset: '2026 Proprietary AI Commerce & Storefront Intelligence Feed',
    records_count: results.length,
    data: results,
    powered_by: 'https://mobiappsystems.com'
  });
}
