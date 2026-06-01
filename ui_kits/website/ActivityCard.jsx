// Lake Chelan Boat Co. — Activity card (Rainbow Falls Tour, Stehekin Pastry Co., etc.)
function ActivityCard({ title, blurb, img }) {
  return (
    <div style={{
      width: 386, background: "#FCFCFD", borderRadius: 20,
      boxShadow: "0 2px 4px -2px rgba(16,24,40,.06), 0 4px 8px -2px rgba(16,24,40,.10)",
      overflow: "hidden", display: "flex", flexDirection: "column",
    }}>
      <div style={{
        height: 220, background: `url(${img}) center/cover`, backgroundColor: "#CDD5DF",
      }} />
      <div style={{ padding: "20px 24px 22px" }}>
        <div style={{
          fontFamily: "var(--font-display)", textTransform: "uppercase",
          fontSize: 22, letterSpacing: ".04em", color: "#101828", lineHeight: 1.1,
        }}>{title}</div>
        <p style={{ margin: "10px 0 16px", fontSize: 14, color: "#344054", lineHeight: 1.55 }}>
          {blurb}
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{
            background: "var(--lcbc-sky)", color: "#fff", border: "none", borderRadius: 6,
            padding: "9px 20px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
            textTransform: "uppercase", letterSpacing: ".02em", cursor: "pointer",
          }}>Tickets</button>
          <button style={{
            background: "var(--lcbc-amber)", color: "#fff", border: "none", borderRadius: 6,
            padding: "9px 20px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
            textTransform: "uppercase", letterSpacing: ".02em", cursor: "pointer",
          }}>Schedule</button>
        </div>
      </div>
    </div>
  );
}
window.ActivityCard = ActivityCard;
