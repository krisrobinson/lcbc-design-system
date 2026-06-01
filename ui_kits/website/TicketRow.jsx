// Lake Chelan Boat Co. — Ticket row (used on Find Tickets pages)
function TicketRow({ boat, color, img, italic, layover, route, price }) {
  return (
    <div style={{
      width: 1216, background: "#FCFCFD", borderRadius: 20, padding: "26px 32px",
      boxShadow: "0 2px 4px -2px rgba(16,24,40,.06), 0 4px 8px -2px rgba(16,24,40,.10)",
      display: "flex", alignItems: "center", gap: 28,
    }}>
      <div style={{
        width: 68, height: 68, borderRadius: "50%", background: color,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <img src={img} style={{ width: 54, filter: "brightness(0) invert(1)" }} />
      </div>
      <div style={{ minWidth: 240 }}>
        <div style={{
          fontFamily: "var(--font-script)", fontStyle: italic ? "italic" : "normal",
          fontSize: 32, color: "#101828", lineHeight: 1,
        }}>{boat}</div>
      </div>
      <div style={{ flex: 1, fontFamily: "var(--font-body)" }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: "#101828" }}>{layover}</div>
        <div style={{ fontSize: 14, color: "#667085", marginTop: 4 }}>{route}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 36, color: "#245B78", lineHeight: 1 }}>
          {price}
        </div>
        <div style={{ fontSize: 13, color: "#667085", marginTop: 4 }}>Adult, one-way</div>
      </div>
      <button style={{
        background: "#E3A02B", color: "#fff", border: "none", borderRadius: 10,
        padding: "12px 22px", display: "flex", gap: 8, alignItems: "center",
        fontFamily: "var(--font-display)", fontSize: 18, textTransform: "uppercase",
        cursor: "pointer", letterSpacing: ".04em",
      }}>
        <i data-lucide="ticket" style={{ width: 22, height: 22, strokeWidth: 2.2 }}></i>
        BOOK
      </button>
    </div>
  );
}
window.TicketRow = TicketRow;
