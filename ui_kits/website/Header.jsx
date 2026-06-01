// Lake Chelan Boat Co. — Header
function Header({ variant = "blue" }) {
  const blue = variant === "blue";
  return (
    <header style={{
      height: 80,
      background: blue ? "#3F82A6" : "#fff",
      display: "flex",
      alignItems: "center",
      padding: "0 80px",
      boxShadow: blue ? "0 24px 48px -12px rgba(16,24,40,.18)" : "none",
      position: "relative",
      zIndex: 5,
    }}>
      <div style={{
        width: "100%", maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <img src={blue ? "assets/lcbc-text-white.png" : "assets/lcbc-logo-black.png"}
             alt="Lake Chelan Boat Co." style={{ height: blue ? 26 : 38 }} />
        <img src="assets/lcbc-icon-white.png"
             alt="" style={{ height: 48, opacity: blue ? 1 : 0, transition: "opacity .2s" }} />
        <nav style={{ display: "flex", gap: 32, fontSize: 16, fontWeight: 500 }}>
          {[["Tickets"], ["Fleet", "▾"], ["Activities"], ["About"]].map(([label, c]) => (
            <a key={label} href="#" style={{
              color: blue ? "#fff" : "#101828",
              textDecoration: "none",
              display: "flex", gap: 6, alignItems: "center",
            }}>{label} {c && <span style={{ fontSize: 10 }}>{c}</span>}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
window.Header = Header;
