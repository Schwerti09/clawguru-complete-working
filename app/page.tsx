export default function Home() {
  return (
    <div className="card">
      <h1 style={{marginTop:0}}>ClawGuru</h1>
      <p className="muted">
        Minimal working build. Zahlungsflow → Access Cookie → gated Dashboard → gated Downloads.
      </p>
      <div className="row" style={{marginTop:12}}>
        <a className="btn primary" href="/pricing">Zum Pricing</a>
        <a className="btn" href="/public-download">Free Download</a>
      </div>
      <hr />
      <p className="muted" style={{marginBottom:0}}>
        Free Lead Magnet: <span className="kbd">/downloads/clawguru-launch-pack.pdf</span>
      </p>
    </div>
  );
}
