import { Link } from "react-router-dom";
import React from "react";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


export default function DashboardCard({ title, link, icon }) {
  return (
    <Link to={link} style={{ textDecoration: "none" }}>
      <div
        style={{
          background: "#FFAE03",
          padding: "25px",
          borderRadius: "12px",
          color: "#000",
          fontWeight: "bold",
          transition: "0.3s",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          cursor: "pointer"
        }}
      >
        {/* Optional icon */}
        {icon && <div style={{ fontSize: "2rem", marginBottom: "10px" }}>{icon}</div>}
        {title}
      </div>
    </Link>
  );
}
