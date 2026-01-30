console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Feedback() {
  const [feedback, setFeedback] = useState([]);

  const load = async () => {
    setFeedback((await api.get("/feedback")).data);
  };

  useEffect(()=>{load();},[]);

  return (
    <div>
      <h2>User Feedback</h2>
      <ul>
        {feedback.map(f=>(
          <li key={f.id}>{f.user.name}: {f.message} ({f.rating}⭐)</li>
        ))}
      </ul>
    </div>
  );
}
