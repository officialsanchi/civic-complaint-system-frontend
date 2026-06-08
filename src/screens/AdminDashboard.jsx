import AdminComplaintRow from "../components/AdminComplaintRow";

export default function AdminDashboard({
  dashboardData,
  tab,
  setTab,
  onLogout,
  onSelect,
}) {

  const counts = dashboardData?.counts || {};
  const statuses = dashboardData?.statuses || [];

  const complaints =
    tab === "all"
      ? dashboardData?.complaints || []
      : dashboardData?.complaints?.filter(
          (c) => c.status === tab
        ) || [];

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "20px 16px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <h2>{dashboardData?.portalName}</h2>
          <p>{dashboardData?.portalDescription}</p>
        </div>

        <button className="btn-ghost" onClick={onLogout}>
          Sign Out
        </button>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
          marginBottom: 32,
        }}
      >
        {Object.entries(counts).map(([key, value]) => (
          <div
            key={key}
            style={{
              background: "white",
              padding: "18px",
              borderRadius: 14,
              cursor: "pointer",
              opacity: tab === key ? 1 : 0.6,
            }}
            onClick={() => setTab(key)}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              {key.replace("-", " ")}
            </p>

            <p
              style={{
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="card">
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #eee",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <button
            className={`nav-tab ${
              tab === "all" ? "active" : ""
            }`}
            onClick={() => setTab("all")}
          >
            All Complaints
          </button>

          {statuses.map((status) => (
            <button
              key={status}
              className={`nav-tab ${
                tab === status ? "active" : ""
              }`}
              onClick={() => setTab(status)}
            >
              {status
                .replace("-", " ")
                .replace(/\b\w/g, (c) =>
                  c.toUpperCase()
                )}
            </button>
          ))}
        </div>

        {/* Complaints */}
        <div>
          {complaints.length === 0 ? (
            <p
              style={{
                padding: 40,
                textAlign: "center",
                color: "#888",
              }}
            >
              No complaints found
            </p>
          ) : (
            complaints.map((complaint) => (
              <AdminComplaintRow
                key={complaint.id}
                complaint={complaint}
                onClick={() => onSelect(complaint)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}