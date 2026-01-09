import { useEffect, useState } from "react";
import { socket } from "../services/socket";

export default function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = () => {
    if (!message) return;

    socket.emit("sendMessage", {
      user: user.username,
      text: message
    });

    setMessage("");
  };

  return (
    <div className="h-screen flex flex-col bg-green-100">
      <div className="bg-green-600 text-white p-4">
        Chat App – {user.username}
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded max-w-xs ${
              m.user === user.username
                ? "bg-green-300 ml-auto"
                : "bg-white"
            }`}
          >
            <b>{m.user}</b>
            <div>{m.text}</div>
          </div>
        ))}
      </div>

      <div className="p-3 flex gap-2 bg-white">
        <input
          className="border flex-1 p-2 rounded"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type message..."
        />
        <button
          onClick={sendMessage}
          className="bg-green-600 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
