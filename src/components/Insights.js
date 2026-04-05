import React from "react";

function Insights({ transactions }) {
  if (transactions.length === 0) return <p>No data available</p>;

  const expenses = transactions.filter(t => t.type === "Expense");
  const highestCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(highestCategory)
    .sort((a,b) => b[1]-a[1])[0];

  return (
    <div className="card">
      <h2>Insights</h2>
      <p>Highest spending category: {topCategory ? topCategory[0] : "N/A"}</p>
      <p>Total transactions: {transactions.length}</p>
    </div>
  );
}

export default Insights;
