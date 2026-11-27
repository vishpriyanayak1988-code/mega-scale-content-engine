export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const email = (req.query.email || '').toString().trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Missing or invalid email parameter. Example: /api/email-verify?email=elon@tesla.com' });
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const isSyntaxValid = emailRegex.test(email);
  const domain = email.split('@') || '';

  const disposableDomains = [
    'tempmail.com', '10minutemail.com', 'mailinator.com', 'guerrillamail.com',
    'throwawaymail.com', 'yopmail.com', 'fakeinbox.com', 'trashmail.com', 'getnada.com'
  ];
  const freeProviders = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'protonmail.com'
  ];

  const isDisposable = disposableDomains.includes(domain);
  const isFreeProvider = freeProviders.includes(domain);
  const isCorporateB2B = isSyntaxValid && !isDisposable && !isFreeProvider;

  return res.status(200).json({
    success: true,
    email,
    domain,
    validation: {
      syntax_valid: isSyntaxValid,
      is_disposable_temp_mail: isDisposable,
      is_free_provider: isFreeProvider,
      is_corporate_b2b: isCorporateB2B,
      deliverability_score: !isSyntaxValid ? 0 : (isDisposable ? 10 : (isCorporateB2B ? 98 : 90))
    },
    recommendation: isDisposable ? 'BLOCK_SIGNUP' : 'ALLOW_USER',
    powered_by: 'https://mobiappsystems.com'
  });
}
