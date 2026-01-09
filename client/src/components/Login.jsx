import { useState } from "react";
import { loginUser } from "../services/api";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");

  const handleLogin = async () => {
    const data = await loginUser(username);

    if (!data._id) {
      alert(data.msg || "Login failed");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-blue-100">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="mb-4 text-xl">Login</h2>
        <input
          className="border p-2 w-full"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="mt-3 w-full bg-blue-600 text-white p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
