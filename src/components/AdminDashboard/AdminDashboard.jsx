// AdminDashboard.jsx
import React from "react";

export default function AdminDashboard() {
  // Total Count (dynamic later)
  const totalDoctors = 12;
  const totalStaff = 18;

  // Leave Data
  const doctorLeaves = [
    { id: 1, name: "Dr. Karan Mehta" },
    { id: 2, name: "Dr. Neha Singh" },
  ];

  const staffLeaves = [
    { id: 1, name: "Sunita (Nurse)" },
  ];

  // Auto Calculate Available
  const doctorsOnLeave = doctorLeaves.length;
  const doctorsAvailable = totalDoctors - doctorsOnLeave;

  const staffOnLeave = staffLeaves.length;
  const staffAvailable = totalStaff - staffOnLeave;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3">Admin Dashboard</h2>
      <p className="text-muted">Center staff & doctors availability overview</p>

      {/* Stats Row */}
      <div className="row g-3">

        {/* Total Doctors */}
        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3">
            <h6 className="text-muted">Total Doctors</h6>
            <h2 className="fw-bold">{totalDoctors}</h2>
          </div>
        </div>

        {/* Total Staff */}
        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3">
            <h6 className="text-muted">Total Staff</h6>
            <h2 className="fw-bold">{totalStaff}</h2>
          </div>
        </div>

        {/* Doctors on Leave */}
        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3 border-danger">
            <h6 className="text-muted">Doctors On Leave</h6>
            <h2 className="fw-bold text-danger">{doctorsOnLeave}</h2>
          </div>
        </div>

        {/* Staff on Leave */}
        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3 border-warning">
            <h6 className="text-muted">Staff On Leave</h6>
            <h2 className="fw-bold text-warning">{staffOnLeave}</h2>
          </div>
        </div>

      </div>

      {/* Availability Section */}
      <div className="row mt-4 g-3">

        {/* Doctors Availability */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white fw-bold">
              Doctors Availability
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <b>Available Doctors:</b> {doctorsAvailable}
              </li>
              <li className="list-group-item">
                <b>Doctors On Leave:</b> {doctorsOnLeave}
              </li>

              {doctorLeaves.map((d) => (
                <li key={d.id} className="list-group-item">
                  ❌ {d.name}
                </li>
              ))}

              {doctorLeaves.length === 0 && (
                <li className="list-group-item text-muted">No doctors on leave today</li>
              )}
            </ul>
          </div>
        </div>

        {/* Staff Availability */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white fw-bold">
              Staff Availability
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <b>Available Staff:</b> {staffAvailable}
              </li>
              <li className="list-group-item">
                <b>Staff On Leave:</b> {staffOnLeave}
              </li>

              {staffLeaves.map((s) => (
                <li key={s.id} className="list-group-item">
                  ❌ {s.name}
                </li>
              ))}

              {staffLeaves.length === 0 && (
                <li className="list-group-item text-muted">No staff on leave today</li>
              )}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
