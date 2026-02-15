import API from "../services/api";

function TransactionList({ transactions, setSelected, refreshTransactions }) {

  const deleteTransaction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?"))
      return;

    try {
      await API.delete(`/transactions/${id}`);
      refreshTransactions(); 
    } catch (err) {
      console.log(err);
    }
  };

  if (!transactions.length)
    return <p>No transactions found</p>;

  return (
    <div>
      <h3>Transactions</h3>

      {transactions.map((t) => (
        <div
          key={t.id}
          style={{
            borderBottom: "1px solid #eee",
            padding: "12px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <strong>{t.title}</strong> — ₹{t.amount}
            <div>{t.category}</div>
          </div>

          {/* Action Buttons */}
          <div>
            <button
              onClick={() => setSelected(t)}
              style={{ marginRight: 10, background: "#2a5298" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteTransaction(t.id)}
              style={{ background: "red" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
