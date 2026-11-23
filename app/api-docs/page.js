'use client';
import { useState } from 'react';

export default function ApiDocsPage() {
  const [domain, setDomain] = useState('allbirds.com');
  const [output, setOutput] = useState('Click "Run Live API Call" to inspect real-time JSON response...');
  const [loading, setLoading] = useState(false);

  async function runLiveApi() {
    setLoading(true);
    setOutput(`Querying https://mobiappsystems.com{domain} ...`);
    try {
      const res = await fetch(`/api/v1/route?store=${encodeURIComponent(domain)}`);
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput('Error: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: '#f8fafc', fontFamily: 'sans-serif', padding: '36px 20px' }}>
      <div style={{ maxWidth: '880px', margin: '0 auto' }}>
        <span style={{ background: '#064e3b', color: '#34d399', padding: '5px 14px', borderRadius: '999px', fontSize: '12px', fontWeight: 700 }}>
          LIVE PRODUCTION API v1.0 • VERCEL EDGE
        </span>
        <h1 style={{ fontSize: '30px', margin: '16px 0 10px', color: '#ffffff' }}>
          Mobiapp Agentic Clearinghouse &amp; Merchant Verification API
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '15px', marginBottom: '28px' }}>
          Real-time <code>/llms.txt</code> verification, AI Shopping trust scoring, and verified checkout routing for autonomous AI agents &amp; B2B apps.
        </p>

        <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px', marginBottom: '22px' }}>
          <h2 style={{ fontSize: '18px', color: '#38bdf8', marginTop: 0 }}>1. Live Interactive API Playground</h2>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter store domain (e.g. nike.com)"
              style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #334155', background: '#020617', color: '#fff', flex: '1', minWidth: '200px', fontSize: '15px' }}
            />
            <button
              onClick={runLiveApi}
              disabled={loading}
              style={{ padding: '12px 22px', borderRadius: '8px', border: 'none', background: '#10b981', color: '#020617', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}
            >
              {loading ? 'Running...' : 'Run Live API Call'}
            </button>
          </div>
          <pre style={{ background: '#020617', border: '1px solid #334155', padding: '16px', borderRadius: '10px', overflowX: 'auto', color: '#34d399', fontSize: '13px' }}>
            {output}
          </pre>
        </div>

        <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px', marginBottom: '22px' }}>
          <h2 style={{ fontSize: '18px', color: '#38bdf8', marginTop: 0 }}>2. Endpoint &amp; Headers</h2>
          <pre style={{ background: '#020617', border: '1px solid #334155', padding: '14px', borderRadius: '10px', overflowX: 'auto', color: '#e2e8f0', fontSize: '13px' }}>
            {`GET https://mobiappsystems.com\nHeaders: x-api-key: YOUR_API_KEY (Optional for Free Sandbox)`}
          </pre>
        </div>

        <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px' }}>
          <h2 style={{ fontSize: '18px', color: '#38bdf8', marginTop: 0 }}>3. API Access Tiers</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            <div style={{ background: '#020617', border: '1px solid #334155', padding: '18px', borderRadius: '12px' }}>
              <h3 style={{ margin: '0 0 6px' }}>Public Sandbox</h3>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#10b981' }}>$0 <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 400 }}>/ month</span></div>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>• 1,000 live store verifications/mo<br />• Standard rate limits<br />• No credit card required</p>
            </div>
            <div style={{ background: '#020617', border: '2px solid #10b981', padding: '18px', borderRadius: '12px' }}>
              <h3 style={{ margin: '0 0 6px' }}>Enterprise Metered</h3>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#10b981' }}>$0.05 <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 400 }}>/ verified tx</span></div>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>• Unlimited high-speed edge calls<br />• Custom affiliate &amp; escrow routing<br />• Dedicated API Key &amp; SLA</p>
              <a href="/brand-audit.html?plan=49" style={{ display: 'inline-block', marginTop: '10px', padding: '10px 16px', background: '#38bdf8', color: '#020617', fontWeight: 700, textDecoration: 'none', borderRadius: '8px', fontSize: '14px' }}>
                Get Enterprise API Key →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
