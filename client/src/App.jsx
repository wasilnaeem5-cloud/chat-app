import { useState } from "react";
import Signup from "./components/signup";
import Login from "./components/Login";
import Chat from "./components/Chat";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  if (!user) {
    return (
      <>
        <Signup setUser={setUser} />
        <Login setUser={setUser} />
      </>
    );
  }

  return <Chat user={user} />;
}
