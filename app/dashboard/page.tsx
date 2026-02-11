import { cookies } from "next/headers";
import { verifyAccessToken } from "@/lib/access";

export default async function Dashboard() {
  const token = cookies().get("claw_access")?.value || "";
  const payload = token ? verifyAccessToken(token) : null;

  if (!payload) {
    return (
      <div className="card">
        <h2 style={{marginTop:0}}>Dashboard (gated)</h2>
        <p className="muted">Kein Zugriff. Geh über <a href="/pricing" style={{textDecoration:"underline"}}>/pricing</a> → kaufen → aktivieren.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Pro Area ✅</h2>
      <p className="muted">Access aktiv bis: <span className="kbd">{new Date(payload.exp * 1000).toISOString()}</span></p>

      <div className="row" style={{marginTop:12}}>
        <a className="btn primary" href="/api/download?key=sprint-pack">Download Sprint Pack (PDF)</a>
        <a className="btn primary" href="/api/download?key=incident-kit">Download Incident Kit (ZIP)</a>
        <a className="btn" href="/api/stripe/portal">Billing Portal</a>
      </div>

      <hr />
      <p className="muted" style={{marginBottom:0}}>
        Hinweis: Diese ZIP-Version liefert Dateien aus <span className="kbd">private_downloads/</span> aus. Ersetze die Platzhalter.
      </p>
    </div>
  );
}
