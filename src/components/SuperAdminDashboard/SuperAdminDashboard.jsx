import React from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import "./dashboard.css";

export default function SuperAdminDashboard({ data }) {
  const navigate = useNavigate();

  const mock = {
    totals: {
      centers: 12,
      doctors: 84,
      patients: 3214,
      staff: 48,
    },

    // todayAppointments: [
    //   {
    //     id: "APPT-1001",
    //     patient: "Rohit Sharma",
    //     time: "09:30 AM",
    //     center: "Mulund Clinic",
    //     status: "Confirmed",
    //   },
    //   {
    //     id: "APPT-1002",
    //     patient: "Sonia Patel",
    //     time: "10:00 AM",
    //     center: "Pune Care",
    //     status: "Pending",
    //   },
    //   {
    //     id: "APPT-1003",
    //     patient: "Ajay Kumar",
    //     time: "11:15 AM",
    //     center: "Andheri Center",
    //     status: "Completed",
    //   },
    // ],
    revenueSeries: [
      { date: "2025-11-10", revenue: 4200 },
      { date: "2025-11-11", revenue: 5300 },
      { date: "2025-11-12", revenue: 4500 },
      { date: "2025-11-13", revenue: 6100 },
      { date: "2025-11-14", revenue: 7200 },
      { date: "2025-11-15", revenue: 6800 },
      { date: "2025-11-16", revenue: 7500 },
      { date: "2025-11-17", revenue: 7900 },
    ],
    revenueSummary: {
      totalThisMonth: 158300,
      changePercent: 8.6,
    },
  };

  const state = data ?? mock;

  return (
    <div className=" p-4 min-vh-100">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary">Super Admin Dashboard</h2>
          <p className="text-muted small">Overview of your entire system</p>
        </div>
        <div className="text-muted small">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {/* Total Centers */}
        <div className="col-md-3">
          <div className="dashboard-card" onClick={() => navigate("/centers")}>
            <span className="small text-uppercase text-muted">
              Total Centers
            </span>
            <h3 className="fw-bold mt-2 text-primary">
              {state.totals.centers}
            </h3>
            <p className="text-muted small">Active + Registered</p>
          </div>
        </div>

        {/* Total Doctors */}
        <div className="col-md-3">
          <div className="dashboard-card" onClick={() => navigate("/doctors")}>
            <span className="small text-uppercase text-muted">
              Total Doctors
            </span>
            <h3 className="fw-bold mt-2 text-success">
              {state.totals.doctors}
            </h3>
            <p className="text-muted small">All Specialities</p>
          </div>
        </div>

        {/* Total Patients */}
        <div className="col-md-3">
          <div className="dashboard-card" onClick={() => navigate("/patients")}>
            <span className="small text-uppercase text-muted">
              Total Patients
            </span>
            <h3 className="fw-bold mt-2 text-warning">
              {state.totals.patients}
            </h3>
            <p className="text-muted small">Registered Patients</p>
          </div>
        </div>

        {/* Appointments Today */}
        <div className="col-md-3">
          <div className="dashboard-card" onClick={() => navigate("/allstaff")}>
            <span className="small text-uppercase text-muted">Total Staff</span>
            <h3 className="fw-bold mt-2 text-danger">
              {state.totals.staff ?? 48}
            </h3>
            <p className="text-muted small">Active • Assigned • Support</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Appointments List */}
        {/* <div className="col-lg-12">
          <div className="card shadow-sm border-0 p-4">
            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-semibold">Today's Appointments</h5>
              <span className="text-muted small">
                {new Date().toLocaleDateString()}
              </span>
            </div>

            <ul className="list-group list-group-flush">
              {state.todayAppointments.map((a) => (
                <li
                  key={a.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <div className="fw-semibold">{a.patient}</div>
                    <div className="text-muted small">
                      {a.center} • {a.time}
                    </div>
                  </div>

                  <span
                    className={`badge rounded-pill ${
                      a.status === "Confirmed"
                        ? "bg-success"
                        : a.status === "Pending"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {a.status}
                  </span>
                </li>
              ))}

              {state.todayAppointments.length === 0 && (
                <li className="list-group-item text-center text-muted">
                  No appointments for today
                </li>
              )}
            </ul>
          </div>
        </div> */}

        {/* Revenue Chart */}
        <div className="col-lg-12">
          <div className="card shadow-sm border-0 p-4">
            <h5 className="fw-semibold mb-3">Revenue Summary</h5>

            <h3 className="fw-bold text-success">
              ₹{state.revenueSummary.totalThisMonth.toLocaleString()}
            </h3>
            <p className="text-muted small">
              This month • Change
              <span
                className={`fw-bold ${
                  state.revenueSummary.changePercent > 0
                    ? "text-success"
                    : "text-danger"
                }`}
              >
                {" "}
                {state.revenueSummary.changePercent}%
              </span>
            </p>

            <div style={{ width: "100%", height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={state.revenueSeries}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#0d6efd"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <p className="text-muted small mt-3">
              Revenue trend for the last 8 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
