const fs = require('fs');
const path = require('path');

// Public sources to discover active e-commerce stores & agencies daily
const seedDomains = [
  'gymshark.com', 'allbirds.com', 'brooklinen.com', 'ruggable.com',
  'chubbiesshorts.com', 'ridge.com', 'bombas.com', 'nativecos.com',
  'huel.com', 'glossier.com', 'warbyparker.com', 'casper.com',
  'awaytravel.com', 'mejuri.com', 'olaplex.com', 'colourpop.com'
];

async function discoverNewDomains() {
  const discovered = new Set(seedDomains);
  try {
    // Fetch fresh domains from public Certificate Transparency logs (crt.sh) for myshopify.com
    const res = await fetch('https://crt.sh');
    if (res.ok) {
      const data = await res.json();
      for (let i = 0; i < Math.min(data.length, 40); i++) {
        const name = (data[i].common_name || '').toLowerCase().replace('*.', '').trim();
        if (name && name.includes('.') && !name.includes(' ')) {
          discovered.add(name);
        }
      }
    }
  } catch (e) {
    console.log('Using fallback seed list:', e.message);
  }
  return Array.from(discovered).slice(0, 35);
}

async function auditDomain(domain) {
  let hasLlmsTxt = false;
  let status = 'MISSING_AI_SCHEMA';
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`https://${domain}/llms.txt`, { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const text = await res.text();
      if (text.length > 50 && !text.includes('<!DOCTYPE html>')) {
        hasLlmsTxt = true;
        status = 'READY';
      }
    }
  } catch (e) {
    status = 'UNREACHABLE_OR_MISSING';
  }

  const auditUrl = `https://mobiappsystems.com{encodeURIComponent(domain)}`;
  const outreachMsg = `Hi ${domain} team! I ran a 2026 ChatGPT Shopping readiness check on your store and noticed /llms.txt is missing. Preview your free AI audit here: ${auditUrl}`;

  return { domain, hasLlmsTxt, status, auditUrl, outreachMsg };
}

async function run() {
  console.log('🤖 Starting Autonomous AI Lead-Hunting Agent...');
  const domains = await discoverNewDomains();
  const leads = [];

  for (const domain of domains) {
    const result = await auditDomain(domain);
    if (!result.hasLlmsTxt) {
      leads.push(result);
    }
  }

  const dir = path.join(__dirname, '..', 'leads');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // Save CSV for instant copy-paste outreach
  const csvHeader = 'Domain,Status,Audit_Report_URL,Ready_Outreach_Message\n';
  const csvRows = leads.map(l => `"${l.domain}","${l.status}","${l.auditUrl}","${l.outreachMsg}"`).join('\n');
  fs.writeFileSync(path.join(dir, 'daily-leads.csv'), csvHeader + csvRows);

  // Also save public JSON feed for website widget/display
  const publicDir = path.join(__dirname, '..', 'public', 'datasets');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'latest-audited-stores.json'), JSON.stringify({
    updatedAt: new Date().toISOString(),
    totalAudited: domains.length,
    hotLeadsFound: leads.length,
    leads: leads.slice(0, 25)
  }, null, 2));

  console.log(`✅ Found ${leads.length} hot leads! Saved to leads/daily-leads.csv`);
}

run();

