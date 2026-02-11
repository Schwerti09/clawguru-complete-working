import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ClawGuru",
  description: "Score → Runbook → Fix → Re-check → Share",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <div className="container">
          <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
            <div style={{display:"flex",flexDirection:"column"}}>
              <a href="/" style={{fontWeight:800, letterSpacing: .2}}>ClawGuru</a>
              <span className="muted" style={{fontSize:12}}>Score → Runbook → Fix → Re-check → Share</span>
            </div>
            <nav style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <a className="btn" href="/check">/check</a>
              <a className="btn" href="/copilot">/copilot</a>
              <a className="btn" href="/pricing">/pricing</a>
              <a className="btn primary" href="/dashboard">/dashboard</a>
            </nav>
          </header>
          <main style={{marginTop:18}}>{children}</main>
          <footer className="muted" style={{marginTop:30,fontSize:12}}>
            Built for Vercel + Netlify. Replace placeholder products in <span className="kbd">private_downloads/</span>.
          </footer>
        </div>
      </body>
    </html>
  );
}
