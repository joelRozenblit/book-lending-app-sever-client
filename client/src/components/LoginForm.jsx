import { useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError(null);
    try {
      const res = await API.post("/auth/login", form);
      login(res.data.token, form.email);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "שגיאה בכניסה");
    }
  };

  return (
    <div>
      <h2>התחברות</h2>
      <input
        placeholder="אימייל"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="סיסמה"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={handleLogin}>התחבר</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>
        אין לך חשבון? <Link to="/register">הרשם כאן</Link>
      </p>
    </div>
  );
}
