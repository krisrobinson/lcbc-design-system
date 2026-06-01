// Lake Chelan Boat Co. — Section header (e.g. "OUR FLEET", "ALL ABOUT — STEHEKIN")
function SectionHeader({ eyebrow, title, kicker, dark }) {
  return (
    <header style={{ textAlign: "center", margin: "80px auto 32px", maxWidth: 1100 }}>
      {kicker && (
        <div style={{
          fontFamily: "var(--font-display)", textTransform: "uppercase",
          fontSize: 16, letterSpacing: ".17em",
          color: dark ? "#FFFFFF" : "#0E8CC4", marginBottom: 10,
        }}>{kicker}</div>
      )}
      {eyebrow && (
        <div style={{
          fontFamily: "var(--font-display)", textTransform: "uppercase",
          fontSize: 24, letterSpacing: ".11em",
          color: dark ? "rgba(255,255,255,.85)" : "#667085",
          marginBottom: 4,
        }}>{eyebrow}</div>
      )}
      <h2 style={{
        margin: 0, fontFamily: "var(--font-display)", textTransform: "uppercase",
        fontSize: 40, lineHeight: 1.05, letterSpacing: ".04em",
        color: dark ? "#fff" : "#101828",
      }}>{title}</h2>
    </header>
  );
}
window.SectionHeader = SectionHeader;
