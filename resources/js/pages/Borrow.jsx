console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function Borrow() {
  const [borrows, setBorrows] = useState([]);
  const [form, setForm] = useState({
    student_name: "",
    book_title: "",
    borrow_date: "",
    return_date: ""
  });

  // Load borrowed books
  const load = async () => {
    const res = await api.get("/borrows");
    setBorrows(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  // Submit borrow request
  const submit = async (e) => {
    e.preventDefault(); // prevent form reload
    await api.post("/borrows", form);
    setForm({ student_name: "", book_title: "", borrow_date: "", return_date: "" });
    load();
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: "30px" }}>
        <h2>Borrow Books Online</h2>
        <form onSubmit={submit}>
          <input
            placeholder="Student Name"
            value={form.student_name}
            onChange={e => setForm({ ...form, student_name: e.target.value })}
          /><br /><br />

          <input
            placeholder="Book Title"
            value={form.book_title}
            onChange={e => setForm({ ...form, book_title: e.target.value })}
          /><br /><br />

          <input
            type="date"
            value={form.borrow_date}
            onChange={e => setForm({ ...form, borrow_date: e.target.value })}
          /><br /><br />

          <input
            type="date"
            value={form.return_date}
            onChange={e => setForm({ ...form, return_date: e.target.value })}
          /><br /><br />

          <button
            type="submit"
            style={{
              background: "#FE4E00",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              cursor: "pointer"
            }}
          >
            Submit Request
          </button>
        </form>

        <h3 style={{ marginTop: "30px" }}>Your Borrowed Books</h3>
        <ul>
          {borrows.map(b => (
            <li key={b.id}>
              {b.student_name} | {b.book_title} | {b.borrow_date} → {b.return_date} | <strong>{b.status}</strong>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
