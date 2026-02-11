export default function Success({ searchParams }: { searchParams: { session_id?: string } }) {
  const sid = searchParams.session_id || "";
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Zahlung erfolgreich ✅</h2>
      <p className="muted">
        Jetzt einmal Zugriff aktivieren. Das setzt einen <span className="kbd">httpOnly</span> Cookie.
      </p>

      <form action="/api/auth/activate" method="POST" style={{display:"grid",gap:10,maxWidth:520}}>
        <label className="muted">Stripe Session ID</label>
        <input name="session_id" defaultValue={sid} placeholder="cs_test_..." required />
        <button className="btn primary" type="submit">Zugriff aktivieren</button>
      </form>

      <hr />
      <a className="btn" href="/dashboard">Zum Dashboard</a>
    </div>
  );
}
