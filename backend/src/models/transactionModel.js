const db = require("../config/db");
exports.addTransaction = (data, callback) => {
  const { user_id, title, amount, category, date, notes } = data;

  const query = `
    INSERT INTO transactions (user_id,title,amount,category,date,notes)
    VALUES (?,?,?,?,?,?)
  `;

  db.query(query, [user_id, title, amount, category, date, notes], callback);
};
exports.updateTransaction = (id, data, callback) => {
  const { title, amount, category, date, notes } = data;

  const query = `
    UPDATE transactions
    SET title=?, amount=?, category=?, date=?, notes=?
    WHERE id=?
  `;

  db.query(query, [title, amount, category, date, notes, id], callback);
};
exports.deleteTransaction = (id, callback) => {
  db.query("DELETE FROM transactions WHERE id=?", [id], callback);
};
exports.getTransactions = (userId, callback) => {
  const query = `
    SELECT * FROM transactions
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(query, [userId], callback);
};
