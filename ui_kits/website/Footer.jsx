// Lake Chelan Boat Co. — Footer
function Footer() {
  return (
    <footer style={{
      background: "#0A2926", color: "#fff", padding: "56px 80px 32px",
      fontFamily: "var(--font-body)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 64, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}>
          <img src="assets/lcbc-text-white.png" style={{ height: 26, marginBottom: 18 }} />
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,.8)", maxWidth: 320 }}>
            Passenger ferry &amp; private charter on Lake Chelan since 1889.
            Daily service to Stehekin and the North Cascades.
          </p>
        </div>
        {[
          { h: "Tickets", l: ["One-way", "Day trips", "Multi-day return", "Combo packages"] },
          { h: "Fleet", l: ["Lady of the Lake", "Lady Express", "Lady Liberty"] },
          { h: "About", l: ["Our story", "Stehekin", "History", "Private charters"] },
          { h: "Contact", l: ["Reservations", "(509) 682-4584", "info@ladyofthelake.com"] },
        ].map(c => (
          <div key={c.h} style={{ flex: "0 0 auto", minWidth: 140 }}>
            <h4 style={{
              margin: 0, fontFamily: "var(--font-display)", textTransform: "uppercase",
              fontSize: 14, letterSpacing: ".11em", color: "#FFFFFF", marginBottom: 14,
            }}>{c.h}</h4>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {c.l.map(s => (
                <li key={s} style={{ fontSize: 14, color: "rgba(255,255,255,.85)" }}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 1280, margin: "40px auto 0", paddingTop: 24,
        borderTop: "1px solid rgba(255,255,255,.15)",
        display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(255,255,255,.6)",
      }}>
        <span>© 2024 Lake Chelan Boat Co. · Estd 1889</span>
        <span>Chelan, WA</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
