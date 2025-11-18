import React, { useState } from "react";

export default function DoctorList() {
  // TODAY's mock data
  const doctors = [
    {
      id: 1,
      name: "Dr. Rohit Verma",
      specialty: "Cardiologist",
      onLeave: false,
      centers: [
        { centerName: "City Hospital", timeFrom: "10:00 AM", timeTo: "2:00 PM" },
        { centerName: "Apollo Clinic", timeFrom: "3:00 PM", timeTo: "6:00 PM" },
      ],
    },

    {
      id: 2,
      name: "Dr. Neha Sharma",
      specialty: "Dentist",
      onLeave: true,
      centers: [],
    },

    {
      id: 3,
      name: "Dr. Akash Singh",
      specialty: "Physician",
      onLeave: false,
      centers: [
        { centerName: "Metro Care", timeFrom: "9:30 AM", timeTo: "1:00 PM" },
      ],
    },
  ];

  return (
    <div className="container py-4">
      <h3 className="mb-3 text-center text-md-start">Doctor List (Today)</h3>

      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Doctor Name</th>
                <th>Specialty</th>
                <th>Centers Visited</th>
                <th>Timing</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {doctors.map((doc, index) => (
                <tr key={doc.id}>
                  <td>{index + 1}</td>

                  {/* NAME */}
                  <td>
                    <b>{doc.name}</b>
                  </td>

                  {/* SPECIALTY */}
                  <td>{doc.specialty}</td>

                  {/* CENTERS LIST */}
                  <td>
                    {doc.onLeave ? (
                      <span className="text-muted">—</span>
                    ) : (
                      doc.centers.map((c, i) => (
                        <div key={i}>
                          • {c.centerName}
                        </div>
                      ))
                    )}
                  </td>

                  {/* TIMINGS */}
                  <td>
                    {doc.onLeave ? (
                      <span className="text-muted">—</span>
                    ) : (
                      doc.centers.map((c, i) => (
                        <div key={i}>
                          <b>{c.timeFrom}</b> → <b>{c.timeTo}</b>
                        </div>
                      ))
                    )}
                  </td>

                  {/* STATUS */}
                  <td>
                    {doc.onLeave ? (
                      <span className="text-danger fw-bold">On Leave ❗</span>
                    ) : (
                      <span className="text-success fw-bold">Available ✔</span>
                    )}
                  </td>
                </tr>
              ))}

              {doctors.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No doctor records available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
