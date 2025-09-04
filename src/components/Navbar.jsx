import React from "react";
import { Navbar } from "react-bootstrap";
import FeedbackIcon from "@mui/icons-material/Feedback";

export default function AppNavbar() {
  return (
    <Navbar bg="dark" variant="dark" className="app-navbar" expand="lg">
      <div style={{ width: "100%", display: "flex", alignItems: "center", padding: "10px 16px" }}>
        <Navbar.Brand className="mb-0" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FeedbackIcon />
          <span style={{ fontWeight: 600 }}>Customer Feedback System</span>
        </Navbar.Brand>
      </div>
    </Navbar>
  );
}
