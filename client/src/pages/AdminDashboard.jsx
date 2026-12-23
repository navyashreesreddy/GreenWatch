
import { useEffect, useState } from "react";
import API_URL from "../api";

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchReports = async () => {
    try {
      const response = await fetch(`${API_URL}/api/issues`);

      if (!response.ok) {
        throw new Error("Failed to fetch reports");
      }

      const data = await response.json();
      setReports(data.issues || []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load community reports.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const updateStatus = async (reportId, newStatus) => {
    setUpdatingId(reportId);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(
        `${API_URL}/api/issues/${reportId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setReports((previousReports) =>
        previousReports.map((report) =>
          report._id === reportId
            ? { ...report, status: data.issue.status }
            : report
        )
      );

      setMessage("Report status updated successfully!");
      setMessageType("success");

    } catch (error) {
      setMessage(error.message);
      setMessageType("error");
      await fetchReports();
    } finally {
      setUpdatingId(null);
    }
  };

  const total = reports.length;
  const pending = reports.filter((r) => r.status === "Pending").length;
  const inProgress = reports.filter(
    (r) => r.status === "In Progress"
  ).length;
  const resolved = reports.filter((r) => r.status === "Resolved").length;

  const categories = [
    "Waste Disposal",
    "Water Pollution",
    "Green Spaces",
    "Public Cleanliness",
    "Blocked Drainage",
    "Other",
  ];

  const categoryCounts = categories.map((category) => ({
    name: category,
    count: reports.filter((r) => r.category === category).length,
  }));

  if (loading) return <h2>Loading analytics...</h2>;

  return (
    <div className="admin-page">
      <nav className="admin-navbar">
        <h2 className="admin-logo">🌱 GreenWatch Admin</h2>
        <span className="admin-nav-label">Analytics Dashboard</span>
      </nav>

      <main className="admin-container">
        <h1 className="admin-heading">Dashboard Overview</h1>

        {message && (
          <div className={`admin-message ${messageType}`} role="status">
            {message}
          </div>
        )}

        <section className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Reports</h3>
            <p>{total}</p>
          </div>

          <div className="admin-stat-card pending-card">
            <h3>Pending</h3>
            <p>{pending}</p>
          </div>

          <div className="admin-stat-card progress-card">
            <h3>In Progress</h3>
            <p>{inProgress}</p>
          </div>

          <div className="admin-stat-card resolved-card">
            <h3>Resolved</h3>
            <p>{resolved}</p>
          </div>
        </section>

        <section className="category-analytics">
          <h2>Reports by Category</h2>

          <div className="category-analytics-grid">
            {categoryCounts.map((item) => (
              <div className="category-analytics-card" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.count}</p>

                <div className="analytics-bar">
                  <div
                    className="analytics-bar-fill"
                    style={{
                      width: `${
                        total === 0 ? 0 : (item.count / total) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-reports-section">
          <h2>All Community Reports</h2>

          {reports.length === 0 ? (
            <p>No reports available yet.</p>
          ) : (
            reports.map((report) => (
              <div className="admin-report-card" key={report._id}>
                <h3>{report.title}</h3>
                <p>{report.description}</p>
                <p>Category: {report.category}</p>
                <p>Location: {report.location}</p>

                <div className="admin-status-controls">
                  <label>Update Status: </label>

                  <select
                    className="admin-status-select"
                    value={report.status}
                    disabled={updatingId === report._id}
                    onChange={(e) =>
                      updateStatus(report._id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                  {updatingId === report._id && (
                    <span> Updating...</span>
                  )}
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
