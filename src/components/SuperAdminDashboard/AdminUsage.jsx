import React from "react";

export default function AdminUsage() {
  const usage = [
    { id: 1, admin: "Rohit Admin", centers: ["Mumbai", "Pune", "Thane", "Nashik", "Nagpur"] },
    { id: 2, admin: "Neha Admin", centers: ["Indore", "Bhopal", "Ujjain"] },
  ];

  return (
    <div className="container p-4">
      <h3>Admin Application Usage</h3>

      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Admin</th>
            <th>Using at Centers</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {usage.map((u) => (
            <tr key={u.id}>
              <td>{u.admin}</td>
              <td>{u.centers.join(", ")}</td>
              <td>{u.centers.length}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
