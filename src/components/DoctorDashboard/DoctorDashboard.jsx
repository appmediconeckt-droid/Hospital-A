import React, { useState } from "react";
import AppointmentList from "./AppointmentList";
import PatientDetails from "./PatientDetails";
import StatsCard from "./StatsCard";

export default function DoctorDashboard() {
  const centerName = "Main Hospital Heart Center"; // FIXED CENTER

  const [selectedPatient, setSelectedPatient] = useState(null);

  const appointments = [
    {
      id: 1,
      name: "Rahul Verma",
      age: 32,
      problem: "Chest Pain",
      time: "09:00 AM",
      status: "Pending",
      history: "Mild BP, No surgery",
    },
    {
      id: 2,
      name: "Amit Sharma",
      age: 45,
      problem: "High BP",
      time: "10:00 AM",
      status: "Pending",
      history: "BP high for 2 years",
    },
    {
      id: 3,
      name: "Neha Patil",
      age: 28,
      problem: "Anxiety Issue",
      time: "11:00 AM",
      status: "Completed",
      history: "Consulted 3 months ago",
    },
  ];

  const totalPatients = appointments.length;
  const completed = appointments.filter((a) => a.status === "Completed").length;
  const pending = totalPatients - completed;

  return (
    <div className="p-4">
      <h2 className="fw-bold text-primary">{centerName} – Doctor Dashboard</h2>
      <p className="text-muted">Welcome, Doctor!</p>

      {/* STATS */}
      <div className="row my-4">
        <StatsCard title="Total Appointments" value={totalPatients} color="primary" />
        <StatsCard title="Pending Patients" value={pending} color="warning" />
        <StatsCard title="Completed" value={completed} color="success" />
      </div>

      <div className="row">
         <div className="col-md-12">
          <PatientDetails patient={selectedPatient} />
        </div>
        {/* LEFT SIDE – APPOINTMENTS LIST */}
        <div className="col-md-12 mt-3">
          <AppointmentList
            appointments={appointments}
            onSelect={setSelectedPatient}
          />
        </div>

        {/* RIGHT SIDE – PATIENT DETAILS */}
       
      </div>
    </div>
  );
}
