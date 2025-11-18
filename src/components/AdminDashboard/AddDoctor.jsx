import React, { useState } from "react";
import AddDoctorModal from "./AddDoctorModal";

export default function DoctorList() {
  const [showModal, setShowModal] = useState(false);

  // Mock Doctor Data
  const doctors = [
    {
      id: 1,
      name: "Dr. Rohit Sharma",
      email: "rohit@gmail.com",
      mobile: "9876543210",
      type: "Single Center",
      centers: [{ name: "City Clinic", location: "Indore" }],
    },
    {
      id: 2,
      name: "Dr. Neha Verma",
      email: "neha@gmail.com",
      mobile: "9988776655",
      type: "Multi Center",
      centers: [
        { name: "Apollo Clinic", location: "Bhopal" },
        { name: "City Care", location: "Indore" },
      ],
    },
  ];

  return (
    <div className="container p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Doctor List</h3>

        {/* ADD BUTTON */}
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Doctor
        </button>
      </div>

      {/* Doctor Table */}
      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Type</th>
                <th>Total Centers</th>
                <th>Centers Detail</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((d, i) => (
                <tr key={d.id}>
                  <td>{i + 1}</td>
                  <td><b>{d.name}</b></td>
                  <td>{d.email}</td>
                  <td>{d.mobile}</td>
                  <td>{d.type}</td>

                  {/* Count how many center */}
                  <td className="text-center">
                    <b>{d.centers.length}</b>
                  </td>

                  {/* List center names */}
                  <td>
                    {d.centers.map((c, idx) => (
                      <div key={idx} className="border rounded p-2 mb-1 bg-light">
                        <b>{c.name}</b> — {c.location}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}

              {doctors.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No doctors available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Doctor Modal */}
      <AddDoctorModal show={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
