import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const EditRequest = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    loanType: "PERSONAL",
    amount: "",
    tenureMonths: "",
    purpose: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const response = await axiosClient.get(`/requests/${id}`);
        const request = response.data.request;

        if (request.status !== "DRAFT") {
          setError("Only draft requests can be edited.");
          return;
        }

        setFormData({
          loanType: request.loanType,
          amount: request.amount,
          tenureMonths: request.tenureMonths,
          purpose: request.purpose
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load request"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axiosClient.patch(`/requests/${id}`, {
        ...formData,
        amount: Number(formData.amount),
        tenureMonths: Number(formData.tenureMonths)
      });

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update request"
      );
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="auth-container">
      <h2>Edit Loan Request</h2>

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
          min="10000"
          max="10000000"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="tenureMonths"
          min="6"
          max="360"
          step="1"
          value={formData.tenureMonths}
          onChange={handleChange}
          required
        />

        <textarea
          name="purpose"
          minLength="10"
          maxLength="200"
          value={formData.purpose}
          onChange={handleChange}
          required
        />

        <button type="submit">Update Request</button>
      </form>

      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
};

export default EditRequest;