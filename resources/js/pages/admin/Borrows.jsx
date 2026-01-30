import { useEffect, useState } from "react";
import api from "../../services/api";
console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000


export default function Borrows() {
  const [requests, setRequests] = useState([]);

  const load = async () => {
    setRequests((await api.get("/admin/borrows")).data);
  };

  useEffect(()=>{load();}, []);

  const updateStatus = async (id,status) => {
    await api.post(`/admin/borrows/${id}/status`, {status});
    load();
  };

  return (
    <div>
      <h2>Borrow Requests</h2>
      <ul>
        {requests.map(r=>(
          <li key={r.id}>
            {r.book_title} | {r.user.name} | {r.status} 
            {r.status==='pending' && <>
              <button onClick={()=>updateStatus(r.id,'approved')}>Approve</button>
              <button onClick={()=>updateStatus(r.id,'returned')}>Mark Returned</button>
            </>}
          </li>
        ))}
      </ul>
    </div>
  );
}
