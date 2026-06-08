import { CATEGORIES, STATUS_CONFIG } from "../data/constants";

export default function AdminComplaintRow({ complaint, onClick }) {
  const s = STATUS_CONFIG[complaint.status];
  const cat = CATEGORIES.find(x => x.id === complaint.category);

  return (
    <div onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 16, padding: "14px 20px",
      borderBottom: "1px solid #f9fafb", cursor: "pointer"
    }}>
      <span style={{ fontSize: 20 }}>{cat?.icon}</span>
      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{complaint.title}</p>
        <p style={{ fontSize: 13, color: "#9ca3af" }}>{complaint.userName} · {complaint.location} · {complaint.date}</p>
      </div>
      <span style={{ fontSize: 12, color: "#9ca3af" }}>{complaint.id}</span>
      <span style={{
        background: s.bg, color: s.color, padding: "4px 10px",
        borderRadius: 20, fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 4
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }}></span>
        {s.label}
      </span>
    </div>
  );
}