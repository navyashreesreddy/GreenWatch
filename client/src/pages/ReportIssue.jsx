
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Leaf,
  ArrowLeft,
  MapPin,
  ImagePlus,
  Send
} from "lucide-react";
import API_URL from "../api";

function ReportIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
  });

  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const user = JSON.parse(
        localStorage.getItem("user") || "null"
      );

      const token = localStorage.getItem("token");

      if (!user?.id || !token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        `${API_URL}/api/issues`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            photo: "",
            userId: user.id,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit report."
        );
      }

      setMessage("Report submitted successfully! 🌱");

      setFormData({
        title: "",
        category: "",
        description: "",
        location: "",
      });

      setPhoto(null);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">
      <nav className="report-navbar">
        <Link to="/dashboard" className="dashboard-logo">
          <Leaf size={27} />
          GreenWatch
        </Link>

        <Link to="/dashboard" className="report-back">
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </nav>

      <main className="report-container">
        <div className="report-heading">
          <p>HELP YOUR COMMUNITY</p>
          <h1>Report an Environmental Issue</h1>
          <span>
            Your report can help make your neighbourhood cleaner and safer.
          </span>
        </div>

        <form className="report-form" onSubmit={handleSubmit}>
          <div className="report-field">
            <label>Issue Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. Overflowing garbage bin near park"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="report-field">
            <label>Issue Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Waste Disposal">Waste Disposal</option>
              <option value="Water Pollution">Water Pollution</option>
              <option value="Green Spaces">Green Spaces</option>
              <option value="Public Cleanliness">Public Cleanliness</option>
              <option value="Blocked Drainage">Blocked Drainage</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="report-field">
            <label>Description *</label>
            <textarea
              name="description"
              placeholder="Describe the environmental issue..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="report-field">
            <label>
              <MapPin size={16} />
              Location *
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter area, street or landmark"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="report-field">
            <label>
              <ImagePlus size={17} />
              Upload an Issue Photo
            </label>

            <label className="photo-upload">
              <ImagePlus size={27} />
              <span>
                {photo ? photo.name : "Click to upload a photo"}
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setPhoto(e.target.files[0] || null)
                }
              />
            </label>
          </div>

          {message && (
            <p
              style={{
                color: message.includes("successfully")
                  ? "green"
                  : "red",
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="report-submit"
            disabled={loading}
          >
            <Send size={18} />
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default ReportIssue;
