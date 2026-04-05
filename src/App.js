import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";
import { transactions as initialData } from "./data";

function App() {
  const [role, setRole] = useState("Viewer");
  const [transactions, setTransactions] = useState(initialData);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { id: Date.now(), ...transaction }]);
  };

  return (
    <div className="container">
      <h1 className="h1">Finance Dashboard</h1>
      <RoleSwitcher role={role} setRole={setRole} />
      <Dashboard transactions={transactions} />
      <Transactions
        transactions={transactions}
        role={role}
        addTransaction={addTransaction}
      />
      <Insights transactions={transactions} />
    </div>
  );
}

export default App;
