import React, { useState } from "react";
import AddStaffModal from "./AddStaffModal";

export default function StaffList() {
  const [showModal, setShowModal] = useState(false);

  // Mock Staff Data
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: "Riya Patel",
      role: "Receptionist",
      phone: "9898989898",
      email: "riya@gmail.com",
      experience: "2",
      gender: "Female",
      centers: ["City Hospital", "Heart Center"],
    },
    {
      id: 2,
      name: "Rahul Sharma",
      role: "Nurse",
      phone: "9123456789",
      email: "rahul@gmail.com",
      experience: "3",
      gender: "Male",
      centers: ["Ortho Center"],
    },
  ]);

  return (
    <div className="p-4">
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
                <th>Centers</th>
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
                  <td>
                    {s.centers.map((c) => (
                      <span key={c} className="badge bg-info text-dark me-1">
                        {c}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}

              {staff.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No staff available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      <AddStaffModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={(newStaff) =>
          setStaff([...staff, { id: staff.length + 1, ...newStaff }])
        }
      />
    </div>
  );
}
