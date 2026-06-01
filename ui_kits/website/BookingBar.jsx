// Lake Chelan Boat Co. — Booking search bar (floats over hero)
function BookingBar() {
  return (
    <div style={{
      width: 1216, margin: "0 auto", padding: "15px 20px", background: "#FCFCFD",
      borderRadius: 20, boxShadow: "0 4px 4px rgba(0,0,0,.25)",
      display: "flex", gap: 16, alignItems: "center",
    }}>
      <div style={{
        background: "#E3A02B", color: "#fff", borderRadius: 10,
        padding: "13px 22px", display: "flex", gap: 11, alignItems: "center",
        fontFamily: "var(--font-display)", fontSize: 24, textTransform: "uppercase",
        cursor: "pointer", flexShrink: 0,
      }}>
        <i data-lucide="ticket" style={{ width: 32, height: 32, strokeWidth: 2.2 }}></i>
        BOOK&nbsp; NOW
      </div>
      {[
        { label: "Service", value: "All available boats" },
        { label: "Trip type", value: "One-way ticket" },
      ].map((f, i) => (
        <label key={i} style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
          <span style={{ fontSize: 14, color: "#344054", fontWeight: 500 }}>{f.label}</span>
          <div style={{
            height: 44, border: "1px solid #D0D5DD", borderRadius: 8, padding: "0 12px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            fontSize: 14, color: "#101828", background: "#fff",
          }}>{f.value}<i data-lucide="chevron-down" style={{ width: 16 }}></i></div>
        </label>
      ))}
      <label style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        <span style={{ fontSize: 14, color: "#344054", fontWeight: 500 }}>Travel dates</span>
        <div style={{
          height: 44, border: "1px solid #D0D5DD", borderRadius: 8, padding: "0 12px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          fontSize: 14, color: "#98A2B3", background: "#fff",
        }}>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <i data-lucide="calendar" style={{ width: 16 }}></i> Select date
          </span>
        </div>
      </label>
      <button style={{
        background: "#0E8CC4", color: "#fff", border: "none", borderRadius: 8,
        padding: "0 22px", height: 44, fontWeight: 700, fontSize: 16, alignSelf: "flex-end",
        display: "flex", gap: 8, alignItems: "center", cursor: "pointer",
      }}>
        <i data-lucide="search" style={{ width: 18 }}></i> Find Tickets
      </button>
    </div>
  );
}
window.BookingBar = BookingBar;
