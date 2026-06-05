import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // Simulated data for student complaints
  const [complaints] = useState([
    { id: "C-101", title: "Hostel Wi-Fi not working", category: "Infrastructure", date: "2026-06-01", status: "Pending" },
    { id: "C-102", title: "Discrepancy in internal marks", category: "Academics", date: "2026-05-28", status: "In Progress" },
    { id: "C-103", title: "Library hours extension during exams", category: "Facilities", date: "2026-05-15", status: "Resolved" },
  ]);

  // Helper to color-code status badges
  const getStatusClass = (status) => {
    if (status === "Resolved") return "status-resolved";
    if (status === "In Progress") return "status-progress";
    return "status-pending";
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Student Dashboard</h1>
            <p>Welcome back! Here is the status of your recent grievances.</p>
          </div>
          <button className="new-complaint-btn" onClick={() => navigate("/submit-grievance")}>
            + File New Grievance
          </button>
        </header>

        {/* Quick Stats */}
        <section className="stats-row">
          <div className="stat-card">
            <h3>Total Filed</h3>
            <p className="stat-number">{complaints.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-number">
              {complaints.filter((c) => c.status === "Pending" || c.status === "In Progress").length}
            </p>
          </div>
          <div className="stat-card">
            <h3>Resolved</h3>
            <p className="stat-number">
              {complaints.filter((c) => c.status === "Resolved").length}
            </p>
          </div>
        </section>

        {/* Complaints Table */}
        <section className="table-container">
          <h2>My Complaints</h2>
          <table className="complaints-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Date Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.length > 0 ? (
                complaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td><strong>{complaint.id}</strong></td>
                    <td>{complaint.title}</td>
                    <td>{complaint.category}</td>
                    <td>{complaint.date}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                    No complaints filed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;