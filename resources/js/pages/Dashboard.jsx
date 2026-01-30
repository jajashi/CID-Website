console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [borrows, setBorrows] = useState([]);
  const [research, setResearch] = useState([]);

  // Load borrows and research data
  const loadBorrows = async () => setBorrows((await api.get("/borrows")).data);
  const loadResearch = async () => setResearch((await api.get("/research")).data);

  useEffect(() => {
    loadBorrows();
    loadResearch();
  }, []);

  return (
    <>
      <Navbar />

      {/* Dashboard Cards Section */}
      <div style={{
        padding: "30px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        <DashboardCard title="📌 Recommended Sites / E-LR Guides" link="/recommended" />
        <DashboardCard title="📰 Updates" link="/updates" />
        <DashboardCard title="📄 Research Soft Copy" link="/research" />
        <DashboardCard title="🤖 Chat Assistance Bot" link="/chat" />
        <DashboardCard title="📚 Borrowing Online Form" link="/borrow" />
        <DashboardCard title="✍️ Feedback Form" link="/feedback" />
      </div>

      {/* Interactive Sections */}
      <div style={{ padding: "30px" }}>
        <section>
          <h2>Your Borrowed Books</h2>
          {borrows.length === 0 ? <p>No borrowed books yet.</p> : (
            <ul>
              {borrows.map(b => (
                <li key={b.id}>
                  {b.student_name ? `${b.student_name} | ` : ""}
                  {b.book_title} | {b.borrow_date} → {b.return_date} | <strong>{b.status}</strong>
                </li>
              ))}
            </ul>
          )}
          <Link to="/borrow">Request New Book</Link>
        </section>

        <section style={{ marginTop: "30px" }}>
          <h2>Research Soft Copies</h2>
          {research.length === 0 ? <p>No research files available.</p> : (
            <ul>
              {research.map(r => (
                <li key={r.id}>
                  {r.title} | {r.author} |{" "}
                  <a href={`http://localhost:8000/storage/${r.file_path}`} target="_blank" rel="noopener noreferrer">
                    View
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section style={{ marginTop: "30px" }}>
          <Link to="/chat">Chat with Library Bot</Link>
        </section>
      </div>
    </>
  );
}
