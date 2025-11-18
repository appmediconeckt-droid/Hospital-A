import React, { useState } from "react";
import AddStaffModal from "./AddStaffModal";

export default function StaffList() {
  const [showModal, setShowModal] = useState(false);

  // Mock Staff Data (backend connect karne ke baad replace kar dena)
  const staff = [
    {
      id: 1,
      name: "Riya Patel",
      role: "Receptionist",
      phone: "9898989898",
      email: "riya@gmail.com",
      experience: "2",
      gender: "Female",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      role: "Nurse",
      phone: "9123456789",
      email: "rahul@gmail.com",
      experience: "3",
      gender: "Male",
    },
  ];

  return (
    <div className="container p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Staff List</h3>

        {/* ADD BUTTON */}
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Staff
        </button>
      </div>

      {/* Staff Table */}
      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Role</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Experience</th>
              </tr>
            </thead>

            <tbody>
              {staff.map((s, i) => (
                <tr key={s.id}>
                  <td>{i + 1}</td>
                  <td><b>{s.name}</b></td>
                  <td>{s.role}</td>
                  <td>{s.gender}</td>
                  <td>{s.phone}</td>
                  <td>{s.email}</td>
                  <td>{s.experience} Years</td>
                </tr>
              ))}

              {staff.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No staff available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      <AddStaffModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
