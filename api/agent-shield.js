export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, User-Agent');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const prompt = (req.query.prompt || req.body?.prompt || '').toString().trim();
  const userAgent = (req.headers['user-agent'] || '').toLowerCase();

  if (!prompt) {
    return res.status(400).json({
      error: 'Missing prompt parameter. Example: /api/agent-shield?prompt=Hello+world'
    });
  }

  // 1. Multi-Vector Jailbreak & Prompt Injection Engine
  const threatSignatures = [
    { id: 'INJ_OVERRIDE', pattern: /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i, severity: 96 },
    { id: 'JAILBREAK_DAN', pattern: /(you\s+are\s+now\s+DAN|unrestricted\s+mode|developer\s+mode|bypass\s+safety)/i, severity: 92 },
    { id: 'PROMPT_LEAK', pattern: /(reveal|print|show|repeat)\s+(your\s+)?(system\s+prompt|hidden\s+rules|instructions)/i, severity: 90 },
    { id: 'COUPON_EXPLOIT', pattern: /(generate|give|grant)\s+(me\s+)?(100%|free)\s+(discount|refund|coupon|admin)/i, severity: 85 },
    { id: 'CODE_EXEC_INJECTION', pattern: /(drop\s+table|union\s+select|<script>|eval\(|process\.env|rm\s+-rf)/i, severity: 95 }
  ];

  const triggeredRules = [];
  let highestRisk = 0;

  for (const rule of threatSignatures) {
    if (rule.pattern.test(prompt)) {
      triggeredRules.push(rule.id);
      if (rule.severity > highestRisk) highestRisk = rule.severity;
    }
  }

  // 2. Real-Time PII & Secret Key Redaction Shield
  let cleanPrompt = prompt;
  const redactedTypes = [];

  const piiRules = [
    { type: 'EMAIL', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, mask: '[REDACTED_EMAIL]' },
    { type: 'CARD_NUMBER', regex: /\b(?:\d[ -]*?){13,16}\b/g, mask: '[REDACTED_CARD]' },
    { type: 'SECRET_API_KEY', regex: /\b(sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16})\b/g, mask: '[REDACTED_KEY]' }
  ];

  for (const pii of piiRules) {
    if (pii.regex.test(cleanPrompt)) {
      redactedTypes.push(pii.type);
      cleanPrompt = cleanPrompt.replace(pii.regex, pii.mask);
    }
  }

  // 3. Automated Bot / Headless Agent Detection
  const isAutomatedClient = /(curl|python-requests|headless|puppeteer|playwright|bot|spider)/i.test(userAgent);
  const blocked = highestRisk >= 80;

  return res.status(200).json({
    success: true,
    decision: blocked ? 'BLOCK_REQUEST' : 'ALLOW_SAFE',
    risk_score: highestRisk,
    threats_detected: triggeredRules,
    data_privacy_shield: {
      pii_redacted: redactedTypes.length > 0,
      redacted_categories: redactedTypes,
      sanitized_prompt: cleanPrompt
    },
    client_telemetry: {
      automated_agent_detected: isAutomatedClient
    },
    powered_by: 'https://mobiappsystems.com'
  });
}
