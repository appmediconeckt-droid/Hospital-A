import React from "react";
import { Link } from "react-router-dom";

export default function AdminList() {
  const admins = [
    { id: 1, name: "Rohit Admin", email: "rohit@admin.com", phone: "9876543210", centers: 5, earning: 120000 },
    { id: 2, name: "Neha Admin", email: "neha@admin.com", phone: "9001122334", centers: 3, earning: 89000 },
  ];

  return (
    <div className="container p-4">
      <h3>Admin List</h3>

      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name (Click to View)</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Total Centers</th>
            <th>Total Earning</th>
          </tr>
        </thead>

        <tbody>
          {admins.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>

              {/* 👉 Clickable Name */}
              <td>
                <Link to="/adminprofile" className="text-decoration-none">
                  {a.name}
                </Link>
              </td>

              <td>{a.email}</td>
              <td>{a.phone}</td>
              <td>{a.centers}</td>
              <td>₹{a.earning.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
