import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import AddGrievance from "./AddGrievance";
function Login() {
  // State to store user input and potential errors
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  // 2. Initialize the navigate function
  const navigate = useNavigate(); 

  // Function to handle the form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default page reload behavior

    // Basic validation
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }

    setError(""); // Clear any existing errors

    // TODO: Replace this with your actual API call (e.g., fetch or axios)
    console.log("Submitting to backend:", { email, password });
    
    // 3. Redirect the user to the Add Grievance page
    navigate("/add-grievance");
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "50px", textAlign: "center", maxWidth: "350px", margin: "0 auto" }}>
        <h1>Student Login</h1>

        {/* Show error message if validation fails */}
        {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

        <form 
          onSubmit={handleSubmit} 
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "10px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "10px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" }}
          />

          <button 
            type="submit" 
            style={{ 
              padding: "10px 20px", 
              fontSize: "16px", 
              cursor: "pointer", 
              backgroundColor: "#007bff", 
              color: "white", 
              border: "none", 
              borderRadius: "4px" 
            }}
          >
            Login
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;