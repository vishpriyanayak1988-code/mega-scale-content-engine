export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const price = parseFloat(req.query.price || '50');
  const cost = parseFloat(req.query.cost || '15');
  const shipping = parseFloat(req.query.shipping || '5');
  const adSpend = parseFloat(req.query.ad_spend || '10');
  const feeRate = parseFloat(req.query.fee_percent || '2.9') / 100;
  const fixedFee = parseFloat(req.query.fixed_fee || '0.30');

  if (isNaN(price) || price <= 0) {
    return res.status(400).json({ error: 'Invalid price parameter. Example: /api/profit?price=50&cost=15&shipping=5&ad_spend=10' });
  }

  const gatewayFee = Number(((price * feeRate) + fixedFee).toFixed(2));
  const totalExpenses = Number((cost + shipping + adSpend + gatewayFee).toFixed(2));
  const netProfit = Number((price - totalExpenses).toFixed(2));
  const profitMarginPercent = Number(((netProfit / price) * 100).toFixed(2));
  const breakEvenRoas = netProfit > 0 ? Number((price / (price - cost - shipping - gatewayFee)).toFixed(2)) : 0;

  return res.status(200).json({
    success: true,
    inputs: { selling_price: price, product_cost: cost, shipping_cost: shipping, ad_spend: adSpend },
    breakdown: {
      payment_gateway_fee: gatewayFee,
      total_cost: totalExpenses,
      net_profit: netProfit,
      net_margin_percent: profitMarginPercent,
      break_even_roas: breakEvenRoas
    },
    status: netProfit > 0 ? 'PROFITABLE' : 'LOSS_MAKING',
    powered_by: 'https://mobiappsystems.com'
  });
}
