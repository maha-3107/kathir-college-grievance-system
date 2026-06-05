import React from "react";
import Navbar from "../components/Navbar";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";
import collegeImage from "../assets/kathir_college.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section
          className="hero"
          style={{
            backgroundImage: `linear-gradient(
              rgba(15,23,42,0.75),
              rgba(30,58,138,0.75)
            ), url(${collegeImage})`,
          }}
        >
          <div className="hero-content">
            <h1>Kathir College Grievance Portal</h1>

            <p>
              Your voice matters. Raise complaints, track their status in real
              time, and get quick support from the college administration.
            </p>

            <button
              className="cta-button"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>
          </div>
        </section>

        {/* Features */}
        <section className="features">
          <div className="card">
            <div className="card-icon">📝</div>
            <h3>Easy Submission</h3>
            <p>
              Submit your grievances quickly, securely, and with optional
              attachments.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">🔍</div>
            <h3>Status Tracking</h3>
            <p>
              Track your grievance progress step-by-step in real time.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">⚡</div>
            <h3>Fast Resolution</h3>
            <p>
              Get priority responses and resolutions directly from the
              administration.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Kathir College Grievance Portal. All
          Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;