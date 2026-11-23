export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const rawStore = (url.searchParams.get("store") || "").toLowerCase().trim();
  const category = (url.searchParams.get("category") || "ecommerce").trim();
  const apiKey = request.headers.get("x-api-key") || url.searchParams.get("api_key") || "public_sandbox";

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-api-key",
    "Cache-Control": "public, max-age=300",
    "X-Powered-By": "Mobiapp-Systems-Clearinghouse-v1"
  };

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (!rawStore) {
    return new Response(JSON.stringify({
      error: "Missing required 'store' domain parameter",
      usage_example: "https://mobiappsystems.com",
      docs: "https://mobiappsystems.com"
    }, null, 2), { status: 400, headers });
  }

  const cleanDomain = rawStore.replace(/^https?:\/\//, "").replace(/\/.*$/, "");

  // Real-time live check for /llms.txt on the target store
  let hasLlmsTxt = false;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const probe = await fetch(`https://${cleanDomain}/llms.txt`, {
      method: "HEAD",
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    hasLlmsTxt = probe.ok;
  } catch (e) {
    hasLlmsTxt = false;
  }

  const trustScore = hasLlmsTxt ? 96 : 38;
  const txId = `mob_tx_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;

  const payload = {
    protocol: "Mobiapp-Agent-Clearinghouse-2026",
    version: "1.0.0",
    status: "ok",
    timestamp: new Date().toISOString(),
    merchant_audit: {
      domain: cleanDomain,
      category: category,
      llms_txt_live: hasLlmsTxt,
      ai_trust_score: trustScore,
      readiness_grade: hasLlmsTxt ? "A+ (AI Ready)" : "C- (Needs AI Schema Setup)"
    },
    transaction_routing: {
      transaction_id: txId,
      verified_audit_url: `https://mobiappsystems.com{encodeURIComponent(cleanDomain)}&tx=${txId}`,
      instant_fix_endpoint: "https://mobiappsystems.com",
      escrow_rail_status: "ready"
    },
    billing: {
      tier: apiKey === "public_sandbox" ? "free_sandbox_tier" : "enterprise_metered_tier",
      unit_cost_usd: apiKey === "public_sandbox" ? "0.00" : "0.05",
      upgrade_url: "https://mobiappsystems.com"
    }
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers
  });
}
