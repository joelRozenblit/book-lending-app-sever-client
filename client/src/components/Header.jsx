import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function Header() {
  const { token, logout, userEmail } = useContext(AuthContext);

  if (!token) return null;

  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: 10, borderBottom: "1px solid #ccc" }}>
      <div>שלום, {userEmail}</div>
      <button onClick={logout}>התנתק</button>
    </header>
  );
}
