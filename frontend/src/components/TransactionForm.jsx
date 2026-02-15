import { useState, useEffect } from "react";
import API from "../services/api";

function TransactionForm({ refreshTransactions, selected, setSelected }) {

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    notes: ""
  });
  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selected) {
        await API.put(`/transactions/${selected.id}`, form);
        alert("Transaction updated");
        setSelected(null);
      } else {
        await API.post("/transactions", form);
        alert("Transaction added");
      }

      refreshTransactions();
      setForm({ title:"", amount:"", category:"", date:"", notes:"" });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{selected ? "Edit Transaction" : "Add Transaction"}</h3>

      <input name="title" value={form.title} placeholder="Title" onChange={handleChange} />
      <input name="amount" value={form.amount} placeholder="Amount" onChange={handleChange} />
      <input name="category" value={form.category} placeholder="Category" onChange={handleChange} />
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      <textarea name="notes" value={form.notes} placeholder="Notes" onChange={handleChange} />

      <button>{selected ? "Update" : "Add"}</button>
    </form>
  );
}

export default TransactionForm;
