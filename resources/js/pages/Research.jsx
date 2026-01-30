console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import api from "../services/api";
import { useEffect, useState } from "react";

export default function Research() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    title: "", author: "", year: "", file: null
  });

  const load = async () => {
    const res = await api.get("/research");
    setList(res.data);
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    const data = new FormData();
    Object.keys(form).forEach(k => data.append(k, form[k]));
    await api.post("/research", data);
    load();
  };

  return (
    <div>
      <h2>Research Soft Copies</h2>

      <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Author" onChange={e=>setForm({...form,author:e.target.value})}/>
      <input placeholder="Year" onChange={e=>setForm({...form,year:e.target.value})}/>
      <input type="file" onChange={e=>setForm({...form,file:e.target.files[0]})}/>
      <button onClick={submit}>Upload</button>

      <ul>
        {list.map(r => (
          <li key={r.id}>
            {r.title} – {r.author}
            <a href={`http://localhost:8000/storage/${r.file_path}`} target="_blank">
              View
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
