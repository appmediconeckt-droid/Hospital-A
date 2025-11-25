import React from "react";
import { Card } from "react-bootstrap";

export default function AssignedPatients() {
  const patients = [
    {
      id: 1,
      name: "Rahul Verma",
      problem: "High BP + Chest Pain",
      phone: "9000011111",
      room: "205",
      bed: "B2",
      center: "Main Hospital Heart Center",
      status: "Under Observation",
      doctor: { name: "Dr. A.K. Sharma", phone: "9898989898" },
      Date: "2025-11-22",
      fromTime: "10:00 AM",
      toTime: "04:00 PM",
    },
    {
      id: 2,
      name: "Rohit Agarwal",
      problem: "Post Surgery Care",
      phone: "9123456780",
      room: "206",
      bed: "B3",
      center: "Main Hospital Heart Center",
      status: "Recovering",
      doctor: { name: "Dr. Prakash Jain", phone: "7777770000" },
      Date: "2025-11-25",
      fromTime: "09:00 AM",
      toTime: "06:00 PM",
    },
    {
      id: 3,
      name: "Sita Sharma",
      problem: "Diabetes Checkup",
      phone: "9898981212",
      room: "110",
      bed: "A1",
      center: "City Hospital (West Wing)",
      status: "Stable",
      doctor: { name: "Dr. Neha Singh", phone: "9000004444" },
      Date: "2025-11-19",
      fromTime: "11:00 AM",
      toTime: "01:00 PM",
    },
  ];

  return (
    <div className="p-4">
      <h2 className="fw-bold mb-4">Assigned Patients</h2>

      <style>{`
        .nowrap {
          white-space: nowrap;
        }
      `}</style>

      <Card className="p-3 shadow-sm">
        <h5 className="fw-bold">Patient Details</h5>
        <hr />

        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-primary text-center nowrap">
              <tr>
                <th>#</th>
                <th>Patient Name</th>
                <th>Phone</th>
                <th>Problem</th>
                <th>Room</th>
                <th>Bed</th>
                <th>Center</th>
                <th>Doctor</th>
                <th>Doctor Phone</th>
                <th>Date</th>
                <th>From Time</th>
                <th>To Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody className="nowrap">
              {patients.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.phone}</td>
                  <td>{p.problem}</td>
                  <td>{p.room}</td>
                  <td>{p.bed}</td>
                  <td>{p.center}</td>
                  <td>{p.doctor.name}</td>
                  <td>{p.doctor.phone}</td>
                  <td>{p.Date}</td>
                  <td>{p.fromTime}</td>
                  <td>{p.toTime}</td>
                  <td>
                    <span className="badge bg-info text-dark">{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </Card>
    </div>
  );
}
