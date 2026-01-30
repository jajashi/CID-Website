console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <>
      <Navbar user={user} />
      <div className="grid">
        <DashboardCard title="🔄 Manage Borrow Requests" link="/admin/borrows" icon="📋" />
        <DashboardCard title="📄 Upload Research PDFs" link="/admin/research" icon="📂" />
        <DashboardCard title="📰 Post Updates / Announcements" link="/admin/updates" icon="🗞️" />
        <DashboardCard title="✍️ View Feedback" link="/admin/feedback" icon="📝" />
      </div>
    </>
  );
}
