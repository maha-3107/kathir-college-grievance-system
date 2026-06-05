import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>&copy; {new Date().getFullYear()} Kathir College Grievance Portal. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "auto",
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#2c3e50",
    color: "#fff",
    fontSize: "0.9rem",
    width: "100%",
  }
};

export default Footer;