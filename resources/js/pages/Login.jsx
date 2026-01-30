console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import api from "../services/api";
import { useState } from "react";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const submit = async () => {
    await api.post("/login",{ email,password });
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Login</h2>
      <input onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
      <input type="password" onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
      <button onClick={submit}>Login</button>
    </div>
  );
}
