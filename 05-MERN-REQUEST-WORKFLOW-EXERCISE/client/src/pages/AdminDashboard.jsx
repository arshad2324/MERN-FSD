import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

const AdminDashboard = () => {
  const { user, logout } = useAuth();

  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const response = await axiosClient.get("/requests");
      setRequests(response.data.requests);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load requests"
      );
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleReview = async (id, status) => {
    const remarks =
      status === "REJECTED"
        ? window.prompt("Enter rejection remarks:")
        : "";

    if (status === "REJECTED" && !remarks?.trim()) {
      return;
    }

    try {
      await axiosClient.patch(`/requests/${id}/status`, {
        status,
        remarks
      });

      await fetchRequests();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to review request"
      );
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      <h1>Admin Loan Dashboard</h1>

      <p>Welcome, {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>

      <button onClick={handleLogout}>Logout</button>

      <h2>All Loan Requests</h2>

      {error && <p className="error">{error}</p>}

      {requests.length === 0 ? (
        <p>No loan requests found.</p>
      ) : (
        <ul>
          {requests.map((request) => (
            <li key={request._id}>
              <p>
                {request.loanType} - ₹{request.amount} -
                {" "}{request.status}
              </p>

              <p>Purpose: {request.purpose}</p>

              {request.status === "PENDING" && (
                <>
                  <button
                    onClick={() =>
                      handleReview(request._id, "APPROVED")
                    }
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      handleReview(request._id, "REJECTED")
                    }
                  >
                    Reject
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminDashboard;