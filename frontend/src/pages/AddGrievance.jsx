import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/AddGrievance.css"; 

function AddGrievance() {
  const navigate = useNavigate();
  
 
  const [formData, setFormData] = useState({
    title: "",
    category: "Academics",
    description: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);


    setTimeout(() => {
      alert("Grievance submitted successfully!");
      navigate("/dashboard"); // Send them back to the dashboard after submitting
    }, 1000);
  };

  return (
    <div className="add-grievance-container">
      <Navbar />

      <main className="form-main">
        <div className="form-card">
          <h2>File a New Grievance</h2>
          <p>Please provide clear details so the administration can resolve your issue quickly.</p>

          <form onSubmit={handleSubmit} className="grievance-form">
            <div className="form-group">
              <label htmlFor="title">Issue Title</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="e.g., Hostel Wi-Fi Not Working"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Academics">Academics & Exams</option>
                <option value="Hostel">Hostel & Mess</option>
                <option value="Infrastructure">Infrastructure & Facilities</option>
                <option value="Administration">Administration & Fees</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Detailed Description</label>
              <textarea
                id="description"
                name="description"
                rows="5"
                placeholder="Explain the issue in detail..."
                value={formData.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn" 
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Grievance"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default AddGrievance;