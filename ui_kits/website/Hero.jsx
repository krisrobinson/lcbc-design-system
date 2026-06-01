// Lake Chelan Boat Co. — Hero with photo + violet→cyan gradient + display copy
function Hero() {
  return (
    <section style={{ position: "relative", height: 581, overflow: "hidden" }}>
      <img src="assets/hero-lake.png" alt=""
           style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(23,92,211,.42) 0%, rgba(142,211,240,.28) 100%)",
      }}></div>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(180deg, rgba(10,41,38,.35) 0%, rgba(10,41,38,0) 40%)",
      }}></div>
      <div style={{
        position: "relative", maxWidth: 1280, margin: "0 auto",
        padding: "80px 80px", color: "#fff",
      }}>
        <div style={{
          fontFamily: "var(--font-display)", textTransform: "uppercase",
          fontSize: 16, letterSpacing: ".17em", color: "#FFFFFF", marginBottom: 12,
        }}>EXPERIENCE THE NORTH CASCADES</div>
        <h1 style={{
          fontFamily: "var(--font-display)", textTransform: "uppercase",
          fontSize: 64, lineHeight: 0.95, margin: 0, color: "#fff", maxWidth: 540,
        }}>VOTED #1 "THINGS&nbsp;TO&nbsp;DO" IN CHELAN</h1>
        <p style={{
          fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.55,
          maxWidth: 460, marginTop: 18, opacity: .96,
        }}>Take a day trip to Stehekin with us and experience the North Cascades in
          all it's wild beauty and see why we're Trip Advisors' 2023 Travelers Choice.</p>
        {/* Slider dots */}
        <div style={{
          position: "absolute", bottom: 70, left: "50%", transform: "translateX(-50%)",
          display: "flex", gap: 12,
        }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: 10, height: 10, borderRadius: "50%",
              background: i === 0 ? "#fff" : "rgba(255,255,255,.5)",
            }}></span>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
