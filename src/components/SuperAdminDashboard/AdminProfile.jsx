// AdminDetails.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function AdminDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.admin) {
    return <h3 className="text-center mt-4 text-danger">Admin Data Not Found!</h3>;
  }

  const admin = state.admin;

  const totalDoctors = admin.centers.reduce((t, c) => t + (c.doctors || 0), 0);
  const totalStaff = admin.centers.reduce((t, c) => t + (c.staff || 0), 0);

  return (
    <div className="p-4">

      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="card shadow p-4">
        <h3 className="fw-bold text-primary">{admin.name}</h3>
        <p><strong>Phone:</strong> {admin.phone}</p>
        <p><strong>Admin Type:</strong> {admin.type}</p>
        <p><strong>Total Centers:</strong> {admin.centers.length}</p>
        <p><strong>Total Doctors:</strong> {totalDoctors}</p>
        <p><strong>Total Staff:</strong> {totalStaff}</p>
      </div>

      <h4 className="mt-4 fw-bold">Centers List</h4>
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Center Name</th>
            <th>Doctors</th>
            <th>Staff</th>
          </tr>
        </thead>
        <tbody>
          {admin.centers.map((c, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td className="fw-bold">{c.name}</td>
              <td>{c.doctors}</td>
              <td>{c.staff}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
