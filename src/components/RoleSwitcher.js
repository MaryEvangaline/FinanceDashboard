import React from "react";

function RoleSwitcher({ role, setRole }) {
  return (
    <div className="card0">
      <label>Role: </label>
      <select className="view0" value={role} onChange={(e) => setRole(e.target.value)}>
        <option>Viewer</option>
        <option>Admin</option>
      </select>
    </div>
  );
}

export default RoleSwitcher;
