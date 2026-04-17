"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function MessagesPage() {
  const [conversations, setConversations] = useState([]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [message, setMessage] = useState("");

  // LOAD DATA
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/messages.json");
        const data = await res.json();
        setConversations(data.conversations || []);
      } catch (err) {
        console.log("Error loading data", err);
      }
    };

    load();
  }, []);

  const activeChat = conversations.find((c) => c.id === activeChatId);

  // SEND MESSAGE
  const sendMessage = () => {
    if (!message.trim()) return;

    const updated = conversations.map((chat) => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              type: "outgoing",
              text: message,
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ],
        };
      }
      return chat;
    });

    setConversations(updated);
    setMessage("");

    toast.success("Message sent successfully");
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 min-h-screen bg-gray-100 container mx-auto">

      {/* LEFT SIDE - CONTACTS */}
      <div className="bg-white p-4 rounded shadow">

        <h2 className="font-bold mb-4">Contacts</h2>

        {conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => setActiveChatId(c.id)}
            className={`p-2 rounded cursor-pointer mb-2 ${
              c.id === activeChatId ? "bg-blue-100" : "hover:bg-gray-100"
            }`}
          >
            {c.name}
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - CHAT */}
      <div className="md:col-span-2 bg-white rounded shadow flex flex-col h-[500px]">

        {/* HEADER ADDED HERE */}
        <div className="p-6 bg-white">
          <h1 className="text-2xl font-bold text-slate-800">
            Messages
          </h1>
          <p className="text-slate-500 text-sm">
            Communicate with your clients
          </p>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto space-y-2 p-4">
          {activeChat?.messages?.map((m, i) => (
            <div
              key={i}
              className={`p-2 rounded w-fit ${
                m.type === "outgoing"
                  ? "bg-blue-600 text-white ml-auto"
                  : "bg-gray-200"
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 flex gap-2 ">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="border p-2 flex-1 rounded"
            placeholder="Write a message..."
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}