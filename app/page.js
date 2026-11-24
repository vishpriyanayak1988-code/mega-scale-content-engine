'use client';
import { useState } from 'react';

export default function HomePage() {
  const [copied, setCopied] = useState(false);
  const badgeCode = `<script src="https://mobiappsystems.com" async></script><a href="https://mobiappsystems.com" target="_blank" rel="noopener" style="font-size:12px;color:#10b981;text-decoration:none;">✔ AI Shopping Ready 2026 • Checked by Mobiapp Systems</a>`;

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(badgeCode);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif', lineHeight: 1.5 }}>
      {/* Top Sticky Bar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', padding: '14px 20px', background: '#070d1f', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 50 }}>
        <a href="/" style={{ fontWeight: 800, fontSize: '17px', color: '#ffffff', textDecoration: 'none' }}>
          Mobiapp Systems
        </a>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <a href="/live-audit/" style={{ background: '#10b981', color: '#020617', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, textDecoration: 'none' }}>
            LIVE FILE COMPILER
          </a>
          <a href="/battle/" style={{ background: '#f59e0b', color: '#020617', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, textDecoration: 'none' }}>
            AI BATTLE ARENA
          </a>
          <a href="/api-docs" style={{ background: '#38bdf8', color: '#020617', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, textDecoration: 'none' }}>
            LIVE API v1
          </a>
        </div>
      </header>

      <main style={{ maxWidth: '1060px', margin: '0 auto', padding: '32px 18px 60px' }}>
        {/* Hero Section */}
        <section style={{ textAlign: 'center', padding: '20px 10px 32px' }}>
          <span style={{ display: 'inline-block', background: '#1e293b', color: '#fbbf24', border: '1px solid #334155', padding: '5px 14px', borderRadius: '999px', fontSize: '11px', fontWeight: 700 }}>
            2026 AGENTIC COMMERCE &amp; CHATGPT SHOPPING STANDARD
          </span>
          <h1 style={{ fontSize: '32px', margin: '16px 0 12px', color: '#ffffff', lineHeight: 1.2 }}>
            Make Your Store Visible to ChatGPT, Perplexity &amp; AI Shopping Agents
          </h1>
          <p style={{ maxWidth: '660px', margin: '0 auto 22px', color: '#94a3b8', fontSize: '15px' }}>
            Preview your custom <code>/llms.txt</code> manifest live in 5 seconds, deploy Merchant JSON-LD feeds, and connect to the 2026 Agentic Clearinghouse API.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href="/live-audit/" style={{ display: 'inline-block', background: '#10b981', color: '#020617', padding: '13px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
              Preview Your Store&apos;s Custom AI File Free →
            </a>
            <a href="/api-docs" style={{ display: 'inline-block', background: '#38bdf8', color: '#020617', padding: '13px 24px', borderRadius: '10px', fontWeight: 800, fontSize: '14px', textDecoration: 'none' }}>
              Open Live Clearinghouse API v1 →
            </a>
          </div>
        </section>

        {/* Free Viral Store Trust Badge Box */}
        <div id="free-viral-badge" style={{ margin: '24px 0 36px', padding: '24px 18px', background: '#0f172a', border: '2px solid #10b981', borderRadius: '16px', textAlign: 'center' }}>
          <span style={{ background: '#064e3b', color: '#34d399', padding: '4px 12px', borderRadius: '999px', fontSize: '11px', fontWeight: 700 }}>
            100% FREE VIRAL STORE TRUST BADGE
          </span>
          <h2 style={{ margin: '12px 0 6px', fontSize: '21px', color: '#ffffff' }}>
            Claim Your Free &quot;2026 AI Shopping Ready&quot; Store Badge
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '14px', maxWidth: '600px', margin: '0 auto' }}>
            Paste this 1-line snippet before <code>&lt;/body&gt;</code> on your store to boost buyer trust:
          </p>
          <textarea
            readOnly
            value={badgeCode}
            style={{ width: '100%', maxWidth: '720px', height: '70px', background: '#020617', color: '#34d399', border: '1px solid #334155', borderRadius: '10px', padding: '10px', fontFamily: 'monospace', fontSize: '12px', margin: '12px auto', display: 'block' }}
          />
          <button
            onClick={handleCopy}
            style={{ background: '#10b981', color: '#020617', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 800, fontSize: '14px', cursor: 'pointer' }}
          >
            {copied ? '✔ Copied! Paste on Your Store Footer' : 'Copy Free Badge Code'}
          </button>
        </div>

        {/* Deployment Packages */}
        <h2 style={{ fontSize: '20px', margin: '32px 0 16px', color: '#ffffff' }}>Introductory 2026 AI Deployment Packages</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#34d399' }}>STARTER LAUNCH OFFER</span>
              <h3 style={{ margin: '8px 0', fontSize: '19px', color: '#ffffff' }}>Store AI Visibility Pack</h3>
              <div style={{ fontSize: '30px', fontWeight: 800, color: '#ffffff', margin: '8px 0 14px' }}>
                $9 <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 400 }}>/ ₹799 one-time</span>
              </div>
              <ul style={{ paddingLeft: '18px', margin: '0 0 20px', color: '#cbd5e1', fontSize: '14px' }}>
                <li>Custom Verified <code>/llms.txt</code> File</li>
                <li>Official ChatGPT Shopping Verified Badge</li>
                <li>Up to 500 Product SKUs Indexed</li>
                <li>15-Minute Fast Email Delivery</li>
              </ul>
            </div>
            <a href="/brand-audit.html?plan=9" style={{ display: 'block', textAlign: 'center', padding: '11px 16px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', background: '#10b981', color: '#020617' }}>
              Book Starter Pack ($9 / ₹799) →
            </a>
          </div>

          <div style={{ background: '#0f172a', border: '2px solid #f59e0b', borderRadius: '14px', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#fbbf24' }}>MOST POPULAR • GROWTH</span>
              <h3 style={{ margin: '8px 0', fontSize: '19px', color: '#ffffff' }}>Full-Store AI Architecture</h3>
              <div style={{ fontSize: '30px', fontWeight: 800, color: '#ffffff', margin: '8px 0 14px' }}>
                $19 <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 400 }}>/ ₹1,599 one-time</span>
              </div>
              <ul style={{ paddingLeft: '18px', margin: '0 0 20px', color: '#cbd5e1', fontSize: '14px' }}>
                <li>Unlimited Product SKUs &amp; Variants</li>
                <li>Dynamic Merchant JSON-LD Schema</li>
                <li><code>/.well-known/mcp.json</code> Agent Endpoint</li>
                <li>Verified Trust Badge + Priority Indexing</li>
              </ul>
            </div>
            <a href="/brand-audit.html?plan=19" style={{ display: 'block', textAlign: 'center', padding: '11px 16px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', background: '#f59e0b', color: '#020617' }}>
              Deploy Full Store ($19 / ₹1,599) →
            </a>
          </div>

          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#38bdf8' }}>AGENCY &amp; CORPORATE</span>
              <h3 style={{ margin: '8px 0', fontSize: '19px', color: '#ffffff' }}>White-Label Enterprise License</h3>
              <div style={{ fontSize: '30px', fontWeight: 800, color: '#ffffff', margin: '8px 0 14px' }}>
                $49 <span style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 400 }}>/ ₹3,999 unlimited</span>
              </div>
              <ul style={{ paddingLeft: '18px', margin: '0 0 20px', color: '#cbd5e1', fontSize: '14px' }}>
                <li>Unlimited Client Store AI Deployments</li>
                <li>Custom Domain White-Label GEO Engine</li>
                <li>Direct Backend MCP &amp; API Integration</li>
                <li>Commercial Reseller Rights</li>
              </ul>
            </div>
            <a href="/brand-audit.html?plan=49" style={{ display: 'block', textAlign: 'center', padding: '11px 16px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', background: '#38bdf8', color: '#020617' }}>
              Acquire License ($49 / ₹3,999) →
            </a>
          </div>
        </div>

        {/* Live Diagnostics & Developer Tools */}
        <h2 style={{ fontSize: '20px', margin: '36px 0 16px', color: '#ffffff' }}>Live Diagnostics &amp; Developer Tools</h2>
