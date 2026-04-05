import React, { useState } from "react";

function Transactions({ transactions, role, addTransaction }) {
  const [filter, setFilter] = useState("");
  const [newTransaction, setNewTransaction] = useState({
    date: "", amount: "", category: "", type: "Expense"
  });

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction(newTransaction);
    setNewTransaction({ date: "", amount: "", category: "", type: "Expense" });
  };

  return (
    <div className="card2">
      <h2>Transactions</h2>
      <input
        className="input"
        placeholder="Filter by category"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <ul className="ul">
        {filtered.map(t => (
          <li key={t.id}>
            {t.date} - ${t.amount} - {t.category} ({t.type})
          </li>
        ))}
      </ul>

      {role === "Admin" && (
        <form onSubmit={handleSubmit} className="form">
          <input  className="form" placeholder="Date" value={newTransaction.date}
            onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}/>
          <input  className="form" placeholder="Amount" value={newTransaction.amount}
            onChange={(e) => setNewTransaction({...newTransaction, amount: Number(e.target.value)})}/>
          <input  className="form" placeholder="Category" value={newTransaction.category}
            onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}/>
          <select  className="form" value={newTransaction.type}
            onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value})}>
            <option>Income</option>
            <option>Expense</option>
          </select>
          <button  className="form" type="submit">Add Transaction</button>
        </form>
      )}
    </div>
  );
}

export default Transactions;
