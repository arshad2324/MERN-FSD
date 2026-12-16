import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { validateRegister } from "../utils/validators";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    const validation = validateRegister(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setBusy(true);
    try {
      await register({ ...form, age: Number(form.age) });
      navigate("/login", {
        replace: true,
        state: { registrationSuccess: "Registration successful. Please log in." }
      });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const data = error.response.data;
        const backendErrors = data?.errors;
        setMessage(
          [data?.message || "Registration failed.", ...(Array.isArray(backendErrors) ? backendErrors : [])]
            .filter(Boolean).join(" ")
        );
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
        <h1>Create account</h1>
        <p className="muted">Register as a customer.</p>
        {message && <div className="alert" role="alert">{message}</div>}
        <label>Full name<input name="name" value={form.name} onChange={update} /></label>
        {errors.name && <small className="error">{errors.name}</small>}
        <label>Email<input name="email" type="email" value={form.email} onChange={update} /></label>
        {errors.email && <small className="error">{errors.email}</small>}
        <label>Password<input name="password" type="password" value={form.password} onChange={update} /></label>
        {errors.password && <small className="error">{errors.password}</small>}
        <label>Age<input name="age" type="number" min="18" value={form.age} onChange={update} /></label>
        {errors.age && <small className="error">{errors.age}</small>}
        <button disabled={busy}>{busy ? "Registering..." : "Register"}</button>
        <p className="form-footer">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}