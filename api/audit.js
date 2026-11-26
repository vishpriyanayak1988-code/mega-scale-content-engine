export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const rawDomain = (req.query.domain || '').toString().trim().toLowerCase();
  if (!rawDomain) {
    return res.status(400).json({
      error: 'Missing domain parameter. Example: /api/audit?domain=gymshark.com'
    });
  }

  const domain = rawDomain.replace(/^https?:\/\//, '').split('/')[0];
  let hasLlmsTxt = false;
  let hasJsonLd = false;
  let platform = 'Custom / Headless';

  try {
    const siteRes = await fetch(`https://${domain}`, { headers: { 'User-Agent': 'Mobiapp-AI-Auditor/2026' } });
    if (siteRes.ok) {
      const html = (await siteRes.text()).toLowerCase();
      if (html.includes('shopify')) platform = 'Shopify';
      else if (html.includes('woocommerce') || html.includes('wp-content')) platform = 'WordPress / WooCommerce';
      hasJsonLd = html.includes('application/ld+json');
    }
  } catch (e) {}

  try {
    const llmsRes = await fetch(`https://${domain}/llms.txt`);
    if (llmsRes.ok) {
      const txt = await llmsRes.text();
      if (txt.length > 50 && !txt.toLowerCase().includes('<html')) hasLlmsTxt = true;
    }
  } catch (e) {}

  const score = (hasLlmsTxt ? 50 : 10) + (hasJsonLd ? 40 : 10);

  return res.status(200).json({
    success: true,
    domain,
    platform,
    ai_readiness_score: score,
    checks: {
      llms_txt_present: hasLlmsTxt,
      json_ld_schema_present: hasJsonLd,
      chatgpt_shopping_ready: hasLlmsTxt && hasJsonLd
    },
    recommendation: hasLlmsTxt
      ? 'Store is ready for 2026 AI Shopping agents.'
      : 'Critical: Deploy /llms.txt and Merchant JSON-LD immediately via https://mobiappsystems.com',
    timestamp: new Date().toISOString()
  });
}

