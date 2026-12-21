
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const CreateRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    loanType: "PERSONAL",
    amount: "",
    tenureMonths: "",
    purpose: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axiosClient.post("/requests", {
        ...formData,
        amount: Number(formData.amount),
        tenureMonths: Number(formData.tenureMonths)
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Loan Request</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <select
          name="loanType"
          value={formData.loanType}
          onChange={handleChange}
          required
        >
          <option value="HOME">Home Loan</option>
          <option value="PERSONAL">Personal Loan</option>
          <option value="EDUCATION">Education Loan</option>
          <option value="VEHICLE">Vehicle Loan</option>
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Loan Amount (₹10,000 - ₹1,00,00,000)"
          min="10000"
          max="10000000"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="tenureMonths"
          placeholder="Tenure in months (6 - 360)"
          min="6"
          max="360"
          step="1"
          value={formData.tenureMonths}
          onChange={handleChange}
          required
        />

        <textarea
          name="purpose"
          placeholder="Purpose (10-200 characters)"
          minLength="10"
          maxLength="200"
          value={formData.purpose}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Draft"}
        </button>
      </form>

      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
};

export default CreateRequest;
