const plans = [
  { key: "daypass", name: "Day Pass", price: "€9", desc: "1 Tag Zugang", action: "Buy Daypass" },
  { key: "pro", name: "Pro", price: "€29", desc: "Pro Area + Downloads", action: "Buy Pro" },
  { key: "team", name: "Team", price: "€79", desc: "Team Access", action: "Buy Team" },
];

export default function Pricing() {
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Pricing</h2>
      <p className="muted">Checkout via Stripe. Danach: Zugriff aktivieren → Dashboard/Downloads.</p>
      <div className="row" style={{marginTop:12}}>
        {plans.map(p => (
          <div key={p.key} className="card" style={{flex:"1 1 240px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:10}}>
              <strong>{p.name}</strong>
              <span className="kbd">{p.price}</span>
            </div>
            <p className="muted">{p.desc}</p>
            <form action="/api/stripe/checkout" method="POST">
              <input type="hidden" name="plan" value={p.key} />
              <button className="btn primary" type="submit">{p.action}</button>
            </form>
          </div>
        ))}
        <div className="card" style={{flex:"1 1 240px"}}>
          <strong>Free</strong>
          <p className="muted">Lead magnet ohne Anmeldung.</p>
          <a className="btn" href="/downloads/clawguru-launch-pack.pdf">Free PDF</a>
        </div>
      </div>
    </div>
  );
}
