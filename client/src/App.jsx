import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/expenses";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [filterCategory, setFilterCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchExpenses = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API_URL, {
        params: { category: filterCategory, search },
      });
      setExpenses(res.data);
    } catch (err) {
      setError("Failed to load expenses. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [filterCategory, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) {
      setError("Please enter a valid title and amount greater than 0.");
      return;
    }
    setError("");
    try {
      await axios.post(API_URL, { title, amount: Number(amount), category, date });
      setTitle("");
      setAmount("");
      setCategory("Food");
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchExpenses();
    } catch (err) {
      setError("Failed to delete expense.");
    }
  };

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Track daily spending with MongoDB persistence.</p>
        </div>
        <div className="total-card">
          <span>Total Shown</span>
          <strong>₹{totalSpent.toLocaleString("en-IN")}</strong>
        </div>
      </header>

      {error && <div className="error-box">{error}</div>}

      <form className="card form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense title (e.g., Lunch, Metro pass)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="form-row">
          <input
            type="number"
            min="1"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button type="submit">Add Expense</button>
        </div>
      </form>

      <div className="filters">
        <input
          type="text"
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {loading ? (
        <p className="muted">Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <p className="muted">No expenses found.</p>
      ) : (
        <div className="list">
          {expenses.map((item) => (
            <div key={item._id} className="card item">
              <div>
                <div className="item-header">
                  <h3>{item.title}</h3>
                  <span className={`badge ${item.category.toLowerCase()}`}>
                    {item.category}
                  </span>
                </div>
                <p className="desc">
                  {new Date(item.date).toLocaleDateString("en-IN")}
                </p>
              </div>
              <div className="actions">
                <strong className="amount">₹{item.amount.toLocaleString("en-IN")}</strong>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}