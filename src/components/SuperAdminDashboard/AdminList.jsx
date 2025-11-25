// AdminList.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminAddModal from "./AdminAddModal";

export default function AdminList() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const admins = [
    {
      id: 1,
      name: "Rohit Sharma",
      phone: "9876543210",
      type: "Single Center",
      centers: [
        { name: "Mumbai Clinic", doctors: 12, staff: 18 }
      ]
    },
    {
      id: 2,
      name: "Sneha Patil",
      phone: "9988776655",
      type: "Multi Center",
      centers: [
        { name: "Pune Care", doctors: 9, staff: 14 },
        { name: "Pimpri Clinic", doctors: 6, staff: 10 }
      ]
    },
  ];

  return (
    <div className="p-4">

      <div className="d-flex justify-content-between mb-3">
        <h3 className="fw-bold text-primary">All Admins</h3>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Admin
        </button>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Type</th>
            <th>Centers</th>
          </tr>
        </thead>

        <tbody>
          {admins.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>

              {/* CLICKABLE NAME */}
              <td
                className="fw-bold text-primary"
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/admin/${a.id}`, { state: { admin: a } })}
              >
                {a.name}
              </td>

              <td>{a.phone}</td>
              <td>{a.type}</td>
              <td>{a.centers.length}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <AdminAddModal show={showModal} onHide={() => setShowModal(false)} />
    </div>
  );
}
