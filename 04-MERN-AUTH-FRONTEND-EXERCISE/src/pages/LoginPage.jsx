import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { isValidEmail } from "../utils/validators";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState(
    location.state?.registrationSuccess ||
    (location.state?.sessionExpired ? "Session expired. Please log in again." : "")
  );
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    if (!form.email.trim() || !isValidEmail(form.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!form.password) {
      setMessage("Password is required.");
      return;
    }

    setBusy(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        setMessage(error.response.data?.message || "Login failed.");
      } else {
        setMessage("Backend is not connected. Registration is currently unavailable.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <form className="panel" onSubmit={submit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Log in to continue.</p>
        {message && <div className="alert" role="alert">{message}</div>}
        <label>Email<input name="email" type="email" value={form.email} onChange={update} /></label>
        <label>Password<input name="password" type="password" value={form.password} onChange={update} /></label>
        <button disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
        <p className="form-footer">New customer? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}