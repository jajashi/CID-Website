import React from "react";
import ReactDOM from "react-dom/client";
import Router from "./router";
import "./styles/theme.css"; 
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
