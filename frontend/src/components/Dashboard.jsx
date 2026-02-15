import { useEffect, useState } from "react";
import API from "../services/api";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [selected, setSelected] = useState(null);


  const getTransactions = async () => {
    const res = await API.get("/transactions");
    setTransactions(res.data);
  };

  useEffect(() => {
    getTransactions();
  }, []);

  const total = transactions.reduce(
    (sum, t) => sum + Number(t.amount),
    0
  );

  return (
    <div className="container">
      <div className="card">
        <h1>Dashboard</h1>
        <h2>Total Expenses: ₹{total}</h2>
      </div>

      <div className="card">
                    <TransactionForm
              refreshTransactions={getTransactions}
              selected={selected}
              setSelected={setSelected}
            />
      </div>

      <div className="card">
        
          <TransactionList
            transactions={transactions}
            refreshTransactions={getTransactions}
            setSelected={setSelected}
          />
      </div>
    </div>
  );
}

export default Dashboard;
