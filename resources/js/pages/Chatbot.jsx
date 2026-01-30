console.log(import.meta.env.VITE_APP_URL); // http://localhost:5173
console.log(import.meta.env.VITE_API_URL); // http://localhost:8000

import { useState } from "react";

export default function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if(!input) return;

    setMessages([...messages, { sender: "user", text: input }]);
    // Simple rule-based response
    const botResponse = input.toLowerCase().includes("hours") 
      ? "The library is open 8am-6pm."
      : "Sorry, I can only answer basic questions now.";

    setMessages([...messages, { sender: "user", text: input }, { sender: "bot", text: botResponse }]);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chat Assistance Bot</h2>
      <div style={{ border:"1px solid #ccc", padding:"10px", height:"300px", overflowY:"auto" }}>
        {messages.map((m,i) => (
          <div key={i} style={{ textAlign: m.sender==="user"?"right":"left" }}>
            <span>{m.text}</span>
          </div>
        ))}
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type your question"/>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
