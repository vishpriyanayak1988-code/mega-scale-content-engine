import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const jsonPath = path.join(process.cwd(), 'public', 'datasets', 'ai-commerce-vault.json');
    if (!fs.existsSync(jsonPath)) {
      return res.status(200).json({
        success: true,
        status: 'HARVESTER_INITIALIZING',
        message: 'Proprietary AI Commerce Data Vault is actively collecting daily records.',
        records_count: 0,
        powered_by: 'https://mobiappsystems.com'
      });
    }

    const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const domainFilter = (req.query.domain || '').toString().trim().toLowerCase();
    const limit = Math.min(200, parseInt(req.query.limit || '50', 10));

    const filtered = domainFilter
      ? raw.filter(r => r.domain.includes(domainFilter))
      : raw;

    return res.status(200).json({
      success: true,
      dataset: '2026 Proprietary AI Commerce & Storefront Intelligence Vault',
      total_vault_records: raw.length,
      returned_records: filtered.slice(-limit).length,
      data: filtered.slice(-limit),
      powered_by: 'https://mobiappsystems.com'
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
