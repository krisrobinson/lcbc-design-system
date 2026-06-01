// Lake Chelan Boat Co. — Boat profile card (used in fleet section)
function FleetCard({ name, color, img, italic, copy }) {
  return (
    <div style={{
      width: 386, background: "#FCFCFD", borderRadius: 20,
      boxShadow: "0 2px 4px -2px rgba(16,24,40,.06), 0 4px 8px -2px rgba(16,24,40,.10)",
      overflow: "hidden",
    }}>
      <div style={{ height: 250, background: "#CDD5DF", position: "relative" }}>
        <img src="assets/fleet-thumb.png" alt=""
             style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{
          position: "absolute", left: 24, bottom: -32, width: 91, height: 91,
          borderRadius: "50%", background: color,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <img src={img} style={{ width: 70, filter: "brightness(0) invert(1)" }} />
        </div>
      </div>
      <div style={{ padding: "44px 28px 24px" }}>
        <div style={{
          fontFamily: "var(--font-script)", fontStyle: italic ? "italic" : "normal",
          fontSize: 36, color: "#101828", lineHeight: 1, letterSpacing: ".02em",
        }}>{name}</div>
        <pre style={{
          margin: "16px 0 0 0", fontFamily: "var(--font-body)", fontSize: 14,
          color: "#344054", lineHeight: 1.7, whiteSpace: "pre-wrap",
        }}>{copy}</pre>
      </div>
    </div>
  );
}
window.FleetCard = FleetCard;
