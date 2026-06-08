import { CATEGORIES, STATUS_CONFIG } from "../data/constants";

export default function ComplaintCard({ complaint, onClick }) {
  const s = STATUS_CONFIG[complaint.status];
  const cat = CATEGORIES.find(x => x.id === complaint.category);

  return (
    <div className="complaint-row" onClick={onClick} style={{
      background: "white", borderRadius: 12, padding: "16px 20px",
      border: "1.5px solid #f3f4f6", cursor: "pointer", transition: "all 0.15s"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 16 }}>{cat?.icon}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{complaint.title}</span>
          </div>
          <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 6 }}>📍 {complaint.location}</p>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>{complaint.id}</span>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>•</span>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>{complaint.date}</span>
          </div>
        </div>

        <span style={{
          background: s.bg, color: s.color, padding: "4px 10px",
          borderRadius: 20, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 4
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }}></span>
          {s.label}
        </span>
      </div>
    </div>
  );
}