import React from "react";

export default function AdminProfile() {
  const admin = {
    name: "Rohit Admin",
    email: "rohit@admin.com",
    phone: "9876543210",
    centers: 5,
    earning: 120000,
  };

  return (
    <div className="container p-4">
      <h3>Admin Profile</h3>

      <div className="card p-3 mt-3">
        <h5>{admin.name}</h5>
        <p>Email: {admin.email}</p>
        <p>Phone: {admin.phone}</p>
        <p>Total Centers: {admin.centers}</p>
        <p>Total Earning: ₹{admin.earning.toLocaleString()}</p>
      </div>
    </div>
  );
}
