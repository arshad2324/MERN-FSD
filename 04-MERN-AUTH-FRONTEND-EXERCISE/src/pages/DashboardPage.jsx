import { useState } from "react";
import axios from "axios";
import { currentUserRequest } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, logout, restoreSession } = useAuth();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const role = String(user?.role || "USER").toUpperCase();
  const isAdmin = role === "ADMIN";

  async function reloadProfile() {
    setBusy(true);
    setNotice("");
    try {
      await restoreSession();
      setNotice("Profile reloaded.");
    } catch (error) {
      if (axios.isAxiosError(error) && !error.response) {
        setNotice("Cannot reach the server. Please try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dashboard-shell">
      <section className="panel dashboard-panel">
        <div className="topline">
          <div>
            <p className="eyebrow">Loan request system</p>
            <h1>{isAdmin ? "Admin Dashboard" : "Customer Dashboard"}</h1>
          </div>
          <button className="secondary" onClick={logout}>Logout</button>
        </div>
        <h2>Welcome, {user?.name || "User"}</h2>
        <div className="profile-grid">
          <Profile label="Name" value={user?.name} />
          <Profile label="Email" value={user?.email} />
          <Profile label="Age" value={user?.age} />
          <Profile label="Role" value={role} />
        </div>
        {notice && <p className="success-message">{notice}</p>}
        <button onClick={reloadProfile} disabled={busy}>
          {busy ? "Reloading..." : "Reload profile"}
        </button>
      </section>
    </main>
  );
}

function Profile({ label, value }) {
  return <div className="profile-item"><span>{label}</span><strong>{value ?? "Not available"}</strong></div>;
}