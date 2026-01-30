import { Navigate } from "react-router-dom";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

export default function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if(user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}
