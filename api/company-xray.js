export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const raw = (req.query.domain || '').toString().trim().toLowerCase();
  if (!raw) {
    return res.status(400).json({ error: 'Missing domain parameter. Example: /api/company-xray?domain=stripe.com' });
  }
  const domain = raw.replace(/^https?:\/\//, '').split('/');

  try {
    // 1. Parallel Live DNS Forensics (MX & NS Records via DNS-over-HTTPS)
    const [mxRes, nsRes, siteRes, robotsRes] = await Promise.allSettled([
      fetch(`https://dns.google{domain}&type=MX`),
      fetch(`https://dns.google{domain}&type=NS`),
      fetch(`https://${domain}`, {
        headers: { 'User-Agent': 'Mobiapp-Enterprise-XRay-Engine/2026' }
      }),
      fetch(`https://${domain}/robots.txt`)
    ]);

    let mxRecords = [];
    if (mxRes.status === 'fulfilled' && mxRes.value.ok) {
      const mxJson = await mxRes.value.json();
      mxRecords = (mxJson.Answer || []).map(a => a.data.toLowerCase());
    }

    let nsRecords = [];
    if (nsRes.status === 'fulfilled' && nsRes.value.ok) {
      const nsJson = await nsRes.value.json();
      nsRecords = (nsJson.Answer || []).map(a => a.data.toLowerCase());
    }

    // Identify Corporate Email & Cloud DNS Infrastructure
    const emailProvider = mxRecords.some(m => m.includes('google')) ? 'Google Workspace'
      : mxRecords.some(m => m.includes('outlook') || m.includes('protection.outlook')) ? 'Microsoft 365'
      : mxRecords.some(m => m.includes('amazonses')) ? 'Amazon SES'
      : mxRecords.length ? 'Custom Enterprise Mail' : 'Not Detected';

    const dnsInfrastructure = nsRecords.some(n => n.includes('cloudflare')) ? 'Cloudflare Enterprise Edge'
      : nsRecords.some(n => n.includes('awsdns')) ? 'Amazon Route53 (AWS)'
      : nsRecords.some(n => n.includes('vercel')) ? 'Vercel Edge Network'
      : nsRecords.some(n => n.includes('googledomains')) ? 'Google Cloud DNS'
      : nsRecords || 'Standard DNS';

    // 2. HTML Deep Tech-Stack, Payment & Ad-Spend Fingerprinting
    let html = '';
    let securityHeaders = {};
    if (siteRes.status === 'fulfilled' && siteRes.value.ok) {
      html = await siteRes.value.text();
      securityHeaders = {
        hsts_enabled: Boolean(siteRes.value.headers.get('strict-transport-security')),
        csp_enabled: Boolean(siteRes.value.headers.get('content-security-policy')),
        server: siteRes.value.headers.get('server') || 'Hidden'
      };
    }

    const lowerHtml = html.toLowerCase();
    const detectedTech = [];
    if (lowerHtml.includes('://shopify.com')) detectedTech.push('Shopify');
    if (lowerHtml.includes('wp-content')) detectedTech.push('WordPress');
    if (lowerHtml.includes('_next/static')) detectedTech.push('Next.js');
    if (lowerHtml.includes('://stripe.com')) detectedTech.push('Stripe Payments');
    if (lowerHtml.includes('://paypal.com')) detectedTech.push('PayPal');
    if (lowerHtml.includes('googletagmanager.com')) detectedTech.push('Google Tag Manager');
    if (lowerHtml.includes('connect.facebook.net')) detectedTech.push('Meta Ad Pixel');
    if (lowerHtml.includes('klaviyo.com')) detectedTech.push('Klaviyo Marketing');
    if (lowerHtml.includes('intercom.io') || lowerHtml.includes('zendesk.com')) detectedTech.push('Enterprise Support Chat');

    const isActivelyRunningPaidAds = detectedTech.includes('Meta Ad Pixel') || detectedTech.includes('Google Tag Manager');

    // 3. Extract Contacts & Social Handles
    const emails = [...new Set((html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])
      .filter(e => !e.endsWith('.png') && !e.endsWith('.jpg')))].slice(0, 5);
    const linkedin = (html.match(/https?:\/\/(www\.)?linkedin\.com\/company\/[a-zA-Z0-9-_]+/i) || []) || null;

    // 4. AI Crawler Firewall Audit
    let robotsTxt = '';
    if (robotsRes.status === 'fulfilled' && robotsRes.value.ok) {
      robotsTxt = await robotsRes.value.text();
    }
    const blocksGPTBot = /user-agent:\s*gptbot[\s\S]*?disallow:\s*\//i.test(robotsTxt);

    return res.status(200).json({
      success: true,
      company_domain: domain,
      infrastructure_forensics: {
        corporate_email_suite: emailProvider,
        dns_edge_provider: dnsInfrastructure,
        security_headers: securityHeaders
      },
      tech_and_revenue_signals: {
        detected_stack: detectedTech,
        actively_running_paid_ads: isActivelyRunningPaidAds,
        ai_crawler_gptbot_blocked: blocksGPTBot
      },
      lead_enrichment: {
        verified_emails: emails,
        linkedin_company_url: linkedin
      },
      powered_by: 'https://mobiappsystems.com'
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'X-Ray Engine failed', details: err.message });
  }
}
