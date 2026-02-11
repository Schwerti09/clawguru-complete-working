"use client";

import { useState } from "react";

export default function Copilot() {
  const [q, setQ] = useState("My site has mixed content and CSP warnings.");
  const [out, setOut] = useState<string>("");

  async function run() {
    setOut("…thinking");
    const res = await fetch("/api/copilot", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ q }),
    });
    const data = await res.json();
    setOut(data.answer || JSON.stringify(data, null, 2));
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Runbook Copilot</h2>
      <p className="muted">Rule-based by default. If <span className="kbd">GEMINI_API_KEY</span> is set, it uses Gemini.</p>
      <div style={{display:"grid",gap:10}}>
        <textarea rows={5} value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn primary" onClick={run}>Generate Runbook</button>
        <pre style={{whiteSpace:"pre-wrap"}} className="card">{out}</pre>
      </div>
    </div>
  );
}
