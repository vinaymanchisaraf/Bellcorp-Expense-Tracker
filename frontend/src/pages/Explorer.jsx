import { useEffect, useState } from "react";
import API from "../services/api";

function Explorer() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    try {
      const res = await API.get(`/transactions?search=${search}`);
      setTransactions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search]);

  return (
    <div>
      <h1 className="explorer-title">Transaction Explorer</h1>


      <input
        placeholder="Search transactions"
        onChange={(e) => setSearch(e.target.value)}
      />

      {transactions.map((t) => (
        <div key={t.id}>
          {t.title} - ₹{t.amount}
        </div>
      ))}
    </div>
  );
}

export default Explorer;
