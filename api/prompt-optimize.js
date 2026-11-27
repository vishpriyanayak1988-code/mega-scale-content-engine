export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const prompt = (req.query.prompt || '').toString().trim();
  if (!prompt) {
    return res.status(400).json({ error: 'Missing prompt parameter. Example: /api/prompt-optimize?prompt=Please kindly write a very detailed blog post about AI' });
  }

  const originalTokens = Math.max(1, Math.ceil(prompt.length / 4));
  const fillerWords = /\b(please|kindly|very|really|basically|actually|just|in order to|could you please|i want you to)\b/gi;
  const optimizedPrompt = prompt.replace(fillerWords, '').replace(/\s+/g, ' ').trim();
  const optimizedTokens = Math.max(1, Math.ceil(optimizedPrompt.length / 4));
  const savedTokens = Math.max(0, originalTokens - optimizedTokens);
  const savingsPercent = originalTokens > 0 ? Number(((savedTokens / originalTokens) * 100).toFixed(1)) : 0;

  return res.status(200).json({
    success: true,
    original_prompt: prompt,
    optimized_prompt: optimizedPrompt,
    metrics: {
      original_tokens: originalTokens,
      optimized_tokens: optimizedTokens,
      tokens_saved: savedTokens,
      cost_reduction_percent: savingsPercent,
      estimated_gpt4_cost_usd: Number(((optimizedTokens / 1000) * 0.03).toFixed(5))
    },
    powered_by: 'https://mobiappsystems.com'
  });
}
