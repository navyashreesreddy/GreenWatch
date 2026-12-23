
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  MapPin,
  ArrowLeft,
  Search
} from "lucide-react";
import API_URL from "../api";

function ExploreReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(`${API_URL}/api/issues`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load reports");
        }

        setReports(data.issues || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Search and filter reports
  const filteredReports = reports.filter((report) => {
    const matchesSearch = report.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || report.category === category;

    const matchesStatus =
      status === "All" || report.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="explore-page">

      <nav className="explore-navbar">
        <Link to="/" className="explore-logo">
          <Leaf size={25} />
          GreenWatch
        </Link>

        <Link to="/" className="explore-back">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </nav>

      <main className="explore-container">

        <div className="explore-heading">
          <h1>Explore Community Reports</h1>
          <p>
            Discover environmental issues reported by people
            in different communities.
          </p>
        </div>

        {/* Search and Filters */}

        <div className="explore-filters">

          <div className="explore-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by report title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Waste Disposal">Waste Disposal</option>
            <option value="Water Pollution">Water Pollution</option>
            <option value="Green Spaces">Green Spaces</option>
            <option value="Public Cleanliness">Public Cleanliness</option>
            <option value="Blocked Drainage">Blocked Drainage</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

        </div>

        {loading && <p>Loading reports...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <p className="explore-result-count">
            Showing {filteredReports.length} of {reports.length} reports
          </p>
        )}

        {!loading && !error && filteredReports.length === 0 && (
          <div className="explore-empty">
            <Leaf size={40} />
            <h2>No Reports Found</h2>
            <p>Try changing your search or filters.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setStatus("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="explore-reports-grid">
          {filteredReports.map((report) => (
            <div className="explore-report-card" key={report._id}>

              <span className="explore-category">
                {report.category}
              </span>

              <h2>{report.title}</h2>

              <p>{report.description}</p>

              <div className="explore-location">
                <MapPin size={16} />
                {report.location}
              </div>

              <span className={`issue-status ${report.status.toLowerCase().replace(" ", "-")}`}>
                {report.status}
              </span>

            </div>
          ))}
        </div>

      </main>
    </div>
  );
}

export default ExploreReports;
