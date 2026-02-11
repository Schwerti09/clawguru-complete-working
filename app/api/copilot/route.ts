import { NextResponse } from "next/server";

async function geminiAnswer(q: string) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: q }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 800 },
    }),
  });

  if (!res.ok) return null;
  const data: any = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("") || null;
  return text;
}

function fallback(q: string) {
  return `RUNBOOK (fallback)\n\nProblem: ${q}\n\n1) Reproduce\n- Check console/network errors\n- Validate env vars in production\n\n2) Diagnose\n- Look for mixed content, CSP, 4xx/5xx\n- Verify redirects and canonical URLs\n\n3) Fix\n- Patch headers/CSP\n- Ensure secure assets + correct origin\n\n4) Re-check\n- Lighthouse, Core Web Vitals\n- Share a short summary + what changed\n`;
}

export async function POST(req: Request) {
  const { q } = await req.json().catch(() => ({ q: "" }));
  const question = String(q || "").slice(0, 4000);

  const ans = (await geminiAnswer(question)) || fallback(question);
  return NextResponse.json({ answer: ans, provider: process.env.GEMINI_API_KEY ? "gemini" : "fallback" });
}
