console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useState } from "react";
import api from "../../services/api";

export default function ResearchUpload() {
  const [form,setForm] = useState({title:"",author:"",year:"",file:null});

  const submit = async () => {
    const data = new FormData();
    Object.keys(form).forEach(k=>data.append(k,form[k]));
    await api.post("/admin/research", data);
    setForm({title:"",author:"",year:"",file:null});
  };

  return (
    <div>
      <h2>Upload Research PDF</h2>
      <input placeholder="Title" onChange={e=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Author" onChange={e=>setForm({...form,author:e.target.value})}/>
      <input placeholder="Year" onChange={e=>setForm({...form,year:e.target.value})}/>
      <input type="file" onChange={e=>setForm({...form,file:e.target.files[0]})}/>
      <button onClick={submit}>Upload</button>
    </div>
  );
}
