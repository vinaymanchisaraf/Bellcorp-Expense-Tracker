const transactionModel = require("../models/transactionModel");
exports.addTransaction = (req, res) => {
  const data = {
    user_id: req.user.id,
    ...req.body
  };

  transactionModel.addTransaction(data, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Transaction added" });
  });
};
exports.getTransactions = (req, res) => {
  try {
    console.log("User from token:", req.user);

    if (!req.user?.id) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    transactionModel.getTransactions(req.user.id, (err, result) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.status(500).json(err);
      }

      res.json(result);
    });

  } catch (error) {
    console.log("SERVER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.updateTransaction = (req, res) => {
  const id = req.params.id;

  transactionModel.updateTransaction(id, req.body, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Transaction updated" });
  });
};

exports.deleteTransaction = (req, res) => {
  const id = req.params.id;

  transactionModel.deleteTransaction(id, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Transaction deleted" });
  });
};
