import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useContext } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import BookList from "./components/BookList";
import { AuthContext, AuthProvider } from "./components/AuthContext";
import Header from "./components/Header";

function AppRoutes() {
  const { token } = useContext(AuthContext);

  return (
    <Routes>
      <Route
        path="/"
        element={token ? <BookList /> : <Navigate to="/login" />}
      />
      <Route
        path="/login"
        element={!token ? <LoginForm /> : <Navigate to="/" />}
      />
      <Route
        path="/register"
        element={!token ? <RegisterForm /> : <Navigate to="/" />}
      />
      <Route path="*" element={<h2>404 - לא נמצא</h2>} />
    </Routes>
  );
}

export default function App() {
  return (
    <>
      <AuthProvider>
        <Header />
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </>
  );
}
