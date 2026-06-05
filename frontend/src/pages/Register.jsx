import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = () => {
    // Simple validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    // Store data in localStorage
    localStorage.setItem(
      "student",
      JSON.stringify(formData)
    );

    // Success message
    alert("Successfully Registered!");

    // Navigate to Login Page
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "50px", textAlign: "center" }}>
        <h1>Student Registration</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={{ padding: "10px", margin: "10px" }}
        />

        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={{ padding: "10px", margin: "10px" }}
        />

        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={{ padding: "10px", margin: "10px" }}
        />

        <br />

        <button
          onClick={handleRegister}
          style={{ padding: "10px 20px" }}
        >
          Register
        </button>
      </div>
    </>
  );
}

export default Register;