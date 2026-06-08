import { CATEGORIES, STATUS_CONFIG } from "../data/constants";

export default function ComplaintDetail({ complaint, isAdmin, onClose, onUpdateStatus }) {
  const s = STATUS_CONFIG[complaint.status];
  const cat = CATEGORIES.find(x => x.id === complaint.category);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: "fixed", inset: 0, background: "rgba(10,20,40,0.5)", display: "flex",
      alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16
    }}>
      <div className="modal" style={{ background: "white", borderRadius: 20, width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20 }}>{cat?.icon}</span>
              <span style={{ background: s.bg, color: s.color, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                {s.label}
              </span>
            </div>
            <h3 style={{ marginTop: 8, fontSize: 18, fontWeight: 700 }}>{complaint.title}</h3>
          </div>
          <button onClick={onClose} style={{ fontSize: 20, background: "none", border: "none", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ padding: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div style={{ background: "#f9fafb", padding: 14, borderRadius: 10 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>REPORTED BY</p>
              <p style={{ fontWeight: 600 }}>{complaint.userName}</p>
            </div>
            <div style={{ background: "#f9fafb", padding: 14, borderRadius: 10 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280" }}>CATEGORY</p>
              <p style={{ fontWeight: 600 }}>{cat?.label}</p>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 6 }}>LOCATION</p>
            <p>📍 {complaint.location}</p>
          </div>

          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 6 }}>DESCRIPTION</p>
            <p style={{ lineHeight: 1.7 }}>{complaint.description}</p>
          </div>

          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 12 }}>NOTIFICATION HISTORY</p>
            {complaint.notifications.map((note, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === complaint.notifications.length - 1 ? "#1a3c6e" : "#d1d5db", marginTop: 6 }}></div>
                <p style={{ fontSize: 14, lineHeight: 1.5 }}>{note}</p>
              </div>
            ))}
          </div>

          {isAdmin && (
            <div style={{ marginTop: 30 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 10 }}>UPDATE STATUS</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {Object.entries(STATUS_CONFIG)
                  .filter(([key]) => key !== complaint.status)
                  .map(([key, config]) => (
                    <button
                      key={key}
                      onClick={() => onUpdateStatus(complaint.id, key)}
                      style={{
                        padding: "10px 18px", borderRadius: 8, border: "none",
                        background: config.bg, color: config.color, fontWeight: 600, cursor: "pointer"
                      }}
                    >
                      → {config.label}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}