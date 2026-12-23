
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Leaf,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  LogOut,
  User,
  MapPin
} from "lucide-react";
import API_URL from "../api";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchIssues = async () => {
      if (!user?.id) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/issues/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch reports.");
        }

        setIssues(data.issues || []);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, [navigate, user?.id]);

  const pendingCount = issues.filter(
    (issue) => issue.status === "Pending"
  ).length;

  const progressCount = issues.filter(
    (issue) => issue.status === "In Progress"
  ).length;

  const resolvedCount = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <div className="dashboard-logo">
          <Leaf size={28} />
          <span>GreenWatch</span>
        </div>

        <div className="dashboard-nav-right">
          <span>
            <User size={18} />
            {user?.name || "Community Member"}
          </span>

          <button onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-container">

        <section className="dashboard-welcome">
          <div>
            <p className="dashboard-tag">COMMUNITY DASHBOARD</p>
            <h1>
              Welcome back, {user?.name || "Member"}! 🌱
            </h1>
            <p>
              Let's work together to make our community cleaner and greener.
            </p>
          </div>

          <button
            className="report-button"
            onClick={() => navigate("/report")}
          >
            <PlusCircle size={19} />
            Report an Issue
          </button>
        </section>

        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <ClipboardList size={25} />
            <h2>{issues.length}</h2>
            <p>Total Reports</p>
          </div>

          <div className="dashboard-stat-card">
            <Clock size={25} />
            <h2>{pendingCount}</h2>
            <p>Pending Issues</p>
          </div>

          <div className="dashboard-stat-card">
            <AlertCircle size={25} />
            <h2>{progressCount}</h2>
            <p>In Progress</p>
          </div>

          <div className="dashboard-stat-card">
            <CheckCircle size={25} />
            <h2>{resolvedCount}</h2>
            <p>Resolved Issues</p>
          </div>

        </section>

        <section className="dashboard-content">

          <div>
            <h2>My Reports</h2>
            <p>Your submitted environmental reports and their current status.</p>
          </div>

          {loading ? (
            <div className="empty-reports">
              <p>Loading your reports...</p>
            </div>
          ) : error ? (
            <div className="empty-reports">
              <p>{error}</p>
              <button
                className="report-button"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          ) : issues.length === 0 ? (
            <div className="empty-reports">
              <ClipboardList size={45} />
              <h3>No Reports Yet</h3>
              <p>
                Start making a difference by reporting an environmental issue in your area.
              </p>

              <button
                className="report-button"
                onClick={() => navigate("/report")}
              >
                <PlusCircle size={18} />
                Submit Your First Report
              </button>
            </div>
          ) : (
            <div className="my-reports-list">
              {issues.map((issue) => (
                <div className="my-report-card" key={issue._id}>

                  <div className="my-report-info">
                    <h3>{issue.title}</h3>

                    <span className="my-report-category">
                      {issue.category}
                    </span>

                    <p>{issue.description}</p>

                    <span className="my-report-location">
                      <MapPin size={15} />
                      {issue.location}
                    </span>

                    <small>
                      Reported on: {new Date(issue.createdAt).toLocaleDateString()}
                    </small>
                  </div>

                  <span
                    className={`issue-status ${issue.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {issue.status}
                  </span>

                </div>
              ))}
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
