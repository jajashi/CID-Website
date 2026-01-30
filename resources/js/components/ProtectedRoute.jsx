import { Navigate } from "react-router-dom";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if(!user || !user.email) return <Navigate to="/login" replace />;

  if(user.role === "admin") return <Navigate to="/admin" replace />;

  return children; // normal user
}
