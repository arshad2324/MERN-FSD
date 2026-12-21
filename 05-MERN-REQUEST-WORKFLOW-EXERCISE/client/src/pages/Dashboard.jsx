
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const response = await axiosClient.get("/requests/my");
      setRequests(response.data.requests);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmitRequest = async (id) => {
    try {
      await axiosClient.patch(`/requests/${id}/submit`);
      await fetchRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit request");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("Logout failed. Please try again.");
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Loan Request Dashboard</h1>

      <p>Welcome, {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <button onClick={handleLogout}>Logout</button>

      <h2>My Loan Requests</h2>

      <Link to="/requests/new">Create New Request</Link>

      {error && <p className="error">{error}</p>}

      {requests.length === 0 ? (
        <p>No loan requests found.</p>
      ) : (
        <ul>
          {requests.map((request) => (
            <li key={request._id}>
              {request.loanType} - ₹{request.amount} - {request.status}
{request.status === "DRAFT" && (
  <button
    onClick={() => navigate(`/requests/edit/${request._id}`)}
  >
    Edit Draft
  </button>
)}
{request.status === "DRAFT" && (
  <button
    onClick={async () => {
      if (!window.confirm("Delete this draft request?")) {
        return;
      }

      try {
        await axiosClient.delete(`/requests/${request._id}`);
        await fetchRequests();
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to delete request"
        );
      }
    }}
  >
    Delete Draft
  </button>
)}
              {request.status === "DRAFT" && (
  <button
    onClick={() => handleSubmitRequest(request._id)}
  >
    Submit Request
  </button>
)}

{request.status === "PENDING" && (
  <button
    onClick={async () => {
      try {
        await axiosClient.patch(`/requests/${request._id}/cancel`);
        await fetchRequests();
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to cancel request"
        );
      }
    }}
  >
    Cancel Request
  </button>
)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
