import ComplaintCard from "../components/ComplaintCard";

export default function UserDashboard({
  user,
  dashboardData,
  onLogout,
  onNew,
  onSelect,
}) {
  const complaints = dashboardData?.complaints || [];

  const stats = dashboardData?.stats || {
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  };

  return (
    <div
      style={{
        maxWidth: 780,
        margin: "0 auto",
        padding: "20px 16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 28,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Hello, {user?.fullName?.split(" ")[0]} 👋
          </p>

          <p style={{ color: "#6b7280" }}>
            Track and manage your complaints
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
          }}
        >
          <button
            className="btn-primary"
            onClick={onNew}
          >
            + New Complaint
          </button>

          <button
            className="btn-ghost"
            onClick={onLogout}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
          marginBottom: 32,
        }}
      >
        {[
          ["Total", stats.total],
          ["Pending", stats.pending],
          ["In Progress", stats.inProgress],
          ["Resolved", stats.resolved],
        ].map(([label, value]) => (
          <div
            key={label}
            style={{
              background: "white",
              padding: "18px 20px",
              borderRadius: 14,
              boxShadow:
                "0 1px 3px rgba(0,0,0,0.05)",
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#6b7280",
              }}
            >
              {label}
            </p>

            <p
              style={{
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Complaints */}
      <h3
        style={{
          marginBottom: 12,
          color: "#374151",
        }}
      >
        Your Complaints
      </h3>

      {complaints.length === 0 ? (
        <div
          className="card"
          style={{
            padding: "60px 20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 60,
              marginBottom: 16,
            }}
          >
            📋
          </div>

          <p
            style={{
              color: "#6b7280",
              marginBottom: 20,
            }}
          >
            No complaints found.
          </p>

          <button
            className="btn-primary"
            onClick={onNew}
          >
            Submit Complaint
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onClick={() => onSelect(complaint)}
            />
          ))}
        </div>
      )}
    </div>
  );
}