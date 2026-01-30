import React from "react";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


export default function Navbar({ user }) {
  return (
    <nav
      style={{
        background: "#E67F0D",
        padding: "15px 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#fff"
      }}
    >
      {/* Logo + Title */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            background: "#fff",
            borderRadius: "5px"
          }}
        >
          {/* Empty Logo */}
        </div>
        <h2 style={{ marginLeft: "15px" }}>E-Library Dashboard</h2>
      </div>

      {/* User Greeting */}
      {user && <span>Welcome, {user.name}</span>}
    </nav>
  );
}
