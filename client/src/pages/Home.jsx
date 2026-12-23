import heroImage from "../assets/hero.png";
import { Link } from "react-router-dom";
import {
  Leaf,
  ArrowRight,
  MapPin,
  Recycle,
  Droplets,
  Trash2,
  TreePine,
  Users,
  CheckCircle
} from "lucide-react";

function Home() {
  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <Leaf size={28} />
          <span>GreenWatch</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#issues">Issues</a>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            <Leaf size={16} /> Together for a cleaner tomorrow
          </span>

          <h1>
            Make Your Community
            <span> Cleaner & Greener.</span>
          </h1>

          <p>
            Report environmental issues, track their progress
            and work together to build a cleaner and healthier
            community.
          </p>

          <div className="hero-buttons">
            <Link to="/report" className="primary-btn">
              Report an Issue <ArrowRight size={18} />
            </Link>

            <Link to="/explore" className="secondary-btn">
              Explore Reports
            </Link>
          </div>

          <div className="hero-note">
            <CheckCircle size={17} />
            Your voice can make a difference.
          </div>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="Green and clean community"
          />
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section" id="about">
        <div className="stat-card">
          <Trash2 />
          <h2>0</h2>
          <p>Issues Reported</p>
        </div>

        <div className="stat-card">
          <CheckCircle />
          <h2>0</h2>
          <p>Issues Resolved</p>
        </div>

        <div className="stat-card">
          <Users />
          <h2>0</h2>
          <p>Community Members</p>
        </div>

        <div className="stat-card">
          <MapPin />
          <h2>0</h2>
          <p>Areas Covered</p>
        </div>
      </section>

      {/* Issue Categories */}
      <section className="issues-section" id="issues">
        <div className="section-heading">
          <span>WHAT WE CARE ABOUT</span>
          <h2>Environmental Issues We Track</h2>
          <p>
            Help us identify and address problems
            affecting our neighbourhoods.
          </p>
        </div>

        <div className="issue-grid">
          <div className="issue-card">
            <Trash2 />
            <h3>Waste Disposal</h3>
            <p>Report illegal dumping and overflowing garbage bins.</p>
          </div>

          <div className="issue-card">
            <Droplets />
            <h3>Water Pollution</h3>
            <p>Identify polluted water bodies and drainage issues.</p>
          </div>

          <div className="issue-card">
            <TreePine />
            <h3>Green Spaces</h3>
            <p>Help protect trees, parks and public green spaces.</p>
          </div>

          <div className="issue-card">
            <Recycle />
            <h3>Public Cleanliness</h3>
            <p>Report littering and unhygienic public spaces.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Small Actions. Big Environmental Impact.</h2>
        <p>
          Be part of the change. Report an issue today
          and help make your community better.
        </p>
        <Link to="/register" className="primary-btn">
          Join GreenWatch <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="logo">
          <Leaf size={22} />
          <span>GreenWatch</span>
        </div>
        <p>Building cleaner communities, together. 🌱</p>
        <p>© 2026 GreenWatch. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
