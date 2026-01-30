import axios from "axios";

/**
 * Use Vite environment variables so the frontend can point to the Laravel backend
 * without hardcoding. Set VITE_API_URL in your .env (Vite env, not Laravel) like:
 * VITE_API_URL=http://localhost:8000
 */
const rawApi = import.meta.env.VITE_API_URL || "http://localhost:8000";
const baseURL = `${rawApi.replace(/\/$/, "")}/api`;

export default axios.create({
  baseURL,
  withCredentials: true,
});
