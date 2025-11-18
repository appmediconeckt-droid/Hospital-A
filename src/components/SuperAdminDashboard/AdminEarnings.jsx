import React from "react";

export default function AdminEarnings() {
  const data = [
    { admin: "Rohit Admin", month: "November", earning: 45000 },
    { admin: "Neha Admin", month: "November", earning: 30000 },
  ];

  return (
    <div className="container p-4">
      <h3>Admin Earnings Report</h3>

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Admin</th>
            <th>Month</th>
            <th>Earning</th>
          </tr>
        </thead>

        <tbody>
          {data.map((e, i) => (
            <tr key={i}>
              <td>{e.admin}</td>
              <td>{e.month}</td>
              <td>₹{e.earning.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
