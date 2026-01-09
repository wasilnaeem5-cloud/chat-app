import { useState } from "react";
import { signupUser } from "../services/api";

export default function Signup({ setUser }) {
  const [username, setUsername] = useState("");

  const handleSignup = async () => {
    const data = await signupUser(username);

    if (!data._id) {
      alert(data.msg || "Signup failed");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };

  return (
    <div className="h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="mb-4 text-xl">Signup</h2>
        <input
          className="border p-2 w-full"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button
          onClick={handleSignup}
          className="mt-3 w-full bg-green-600 text-white p-2 rounded"
        >
          Signup
        </button>
      </div>
    </div>
  );
}
