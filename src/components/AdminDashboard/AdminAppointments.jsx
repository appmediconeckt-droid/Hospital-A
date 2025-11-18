import React, { useState } from "react";

export default function AdminAppointments() {
  // Dummy doctors list
  const doctors = [
    { id: 1, name: "Dr. Rohit Sharma" },
    { id: 2, name: "Dr. Neha Aggarwal" },
  ];

  // Dummy appointment data
  const appointmentData = {
    1: [
      {
        center: "Mumbai Center",
        totalPatients: 5,
        patients: [
          { name: "Amit", phone: "9876543210", problem: "Fever" },
          { name: "Riya", phone: "9090909090", problem: "Cough" },
          { name: "Karan", phone: "8989898989", problem: "Headache" },
          { name: "Suman", phone: "7878787878", problem: "BP Issue" },
          { name: "Meena", phone: "9099887766", problem: "Weakness" },
        ],
      },
      {
        center: "Pune Center",
        totalPatients: 3,
        patients: [
          { name: "Arjun", phone: "9000011112", problem: "Back Pain" },
          { name: "Sita", phone: "9887766554", problem: "Sugar Check" },
          { name: "Divya", phone: "9333445566", problem: "Cold" },
        ],
      },
    ],

    2: [
      {
        center: "Delhi Center",
        totalPatients: 4,
        patients: [
          { name: "Mohit", phone: "8778877889", problem: "Stomach Pain" },
          { name: "Jyoti", phone: "7555443322", problem: "Eye Issue" },
          { name: "Farhan", phone: "8111222333", problem: "Fever" },
          { name: "Tina", phone: "8009007006", problem: "Throat Pain" },
        ],
      },
    ],
  };

  const [selectedDoctor, setSelectedDoctor] = useState("");
  const data = appointmentData[selectedDoctor] || [];

  return (
    <div className="container p-4">
      <h3 className="mb-3">Appointments Overview</h3>

      {/* Doctor Select */}
      <div className="mb-4">
        <label className="form-label fw-bold">Select Doctor</label>
        <select
          className="form-select"
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option value="">-- Choose Doctor --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Show Results */}
      {selectedDoctor && (
        <>
          <h5 className="mt-3 mb-3">
            Today Appointments for:{" "}
            <span className="text-primary fw-bold">
              {doctors.find((d) => d.id == selectedDoctor)?.name}
            </span>
          </h5>

          {data.map((center, index) => (
            <div key={index} className="mb-4">
              <h5 className="bg-dark text-white p-2 rounded">
                {center.center} — {center.totalPatients} Patients
              </h5>

              <table className="table table-bordered">
                <thead className="table-secondary">
                  <tr>
                    <th>#</th>
                    <th>Patient Name</th>
                    <th>Phone</th>
                    <th>Problem</th>
                  </tr>
                </thead>

                <tbody>
                  {center.patients.map((p, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{p.name}</td>
                      <td>{p.phone}</td>
                      <td>{p.problem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
