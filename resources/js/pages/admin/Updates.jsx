console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Updates() {
  const [updates,setUpdates] = useState([]);
  const [form,setForm] = useState({title:"",content:""});

  const load = async ()=>{ setUpdates((await api.get("/updates")).data); }
  useEffect(()=>{load();},[]);

  const submit = async () => {
    await api.post("/admin/updates", form);
    setForm({title:"",content:""});
    load();
  };

  return (
    <div>
      <h2>Updates / Announcements</h2>
      <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
      <textarea placeholder="Content" value={form.content} onChange={e=>setForm({...form,content:e.target.value})}></textarea>
      <button onClick={submit}>Post</button>

      <ul>{updates.map(u=><li key={u.id}>{u.title}: {u.content}</li>)}</ul>
    </div>
  );
}
