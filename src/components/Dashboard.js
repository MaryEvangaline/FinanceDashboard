import React from "react";

function Dashboard({ transactions }) {
  const income = transactions
    .filter(t => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="flex">
      <div className="card1"><h2>Total Balance</h2><p>${balance}</p></div>
      <div className="card1"><h2>Income</h2><p>${income}</p></div>
      <div className="card1"><h2>Expenses</h2><p>${expenses}</p></div>
    </div>
  );
}

export default Dashboard;
