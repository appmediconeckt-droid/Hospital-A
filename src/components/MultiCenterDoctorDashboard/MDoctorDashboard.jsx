import { useState } from "react";

export default function DoctorDashboard() {
  const doctor = {
    name: "Dr. Rahul Verma",
    specialization: "Cardiologist",
    experience: 12,

    centers: [
      {
        id: 1,
        name: "Andheri Health Center",
        staffAssigned: 6,
        totalAppointments: 124,
        todayAppointments: 14,
        timing: "9:00 AM - 3:00 PM",
        waiting: 5,
        completed: 9,
      },
      {
        id: 2,
        name: "Thane Clinic",
        staffAssigned: 4,
        totalAppointments: 89,
        todayAppointments: 11,
        timing: "4:00 PM - 9:00 PM",
        waiting: 3,
        completed: 8,
      },
      {
        id: 3,
        name: "Worli Medical Center",
        staffAssigned: 5,
        totalAppointments: 74,
        todayAppointments: 8,
        timing: "10:00 AM - 2:00 PM",
        waiting: 2,
        completed: 6,
      },
    ],
  };

  // calculated totals
  const totalCenters = doctor.centers.length;
  const totalStaff = doctor.centers.reduce((t, c) => t + c.staffAssigned, 0);
  const totalAppointments = doctor.centers.reduce(
    (t, c) => t + c.totalAppointments,
    0
  );
  const todayAppointments = doctor.centers.reduce(
    (t, c) => t + c.todayAppointments,
    0
  );

  return (
    <div className=" p-4">
      <h2 className="fw-bold text-primary mb-1">Doctor Dashboard</h2>
      <p className="text-muted">Welcome, {doctor.name} 👋</p>

      {/* Overall Stats */}
      <div className="row g-3 mb-4">
        <DashboardCard title="Total Centers" value={totalCenters} color="#007bff" />
        <DashboardCard title="Total Staff Assigned" value={totalStaff} color="#28a745" />
        <DashboardCard title="Total Appointments" value={totalAppointments} color="#6f42c1" />
        <DashboardCard title="Today’s Appointments" value={todayAppointments} color="#dc3545" />
      </div>

      <h4 className="fw-bold mt-4 mb-3 text-primary">Your Centers</h4>

      <div className="row g-3">
        {doctor.centers.map((c) => (
          <div className="col-md-6 col-lg-4" key={c.id}>
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="fw-bold text-primary">{c.name}</h5>

                <p className="mb-1">
                  <strong>⏱ Timing:</strong> {c.timing}
                </p>

                <p className="mb-1">
                  <strong>👨‍⚕️ Staff Assigned:</strong> {c.staffAssigned}
                </p>

                <p className="mb-1">
                  <strong>📅 Total Appointments:</strong> {c.totalAppointments}
                </p>

                <p className="mb-1">
                  <strong>📆 Today’s Appointments:</strong> {c.todayAppointments}
                </p>

                <p className="mb-1">
                  <strong>⌛ Waiting:</strong> {c.waiting}
                </p>

                <p className="mb-2">
                  <strong>✔ Completed:</strong> {c.completed}
                </p>

                <button className="btn btn-outline-primary btn-sm w-100">
                  View Appointments →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Reusable small card
function DashboardCard({ title, value, color }) {
  return (
    <div className="col-md-3">
      <div
        className="p-3 shadow-sm rounded text-white text-center"
        style={{ background: color }}
      >
        <h5 className="fw-bold">{title}</h5>
        <h3 className="fw-bold">{value}</h3>
      </div>
    </div>
  );
}
