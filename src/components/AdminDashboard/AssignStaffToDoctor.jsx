import React, { useState } from "react";

export default function AssignStaffToDoctor() {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedStaff, setSelectedStaff] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [assignments, setAssignments] = useState([]);

  // Mock Doctors List
  const doctors = [
    { id: 1, name: "Dr. Rohit Verma", specialty: "Cardiologist", onLeave: false },
    { id: 2, name: "Dr. Neha Sharma", specialty: "Dentist", onLeave: true },
    { id: 3, name: "Dr. Akash Singh", specialty: "Physician", onLeave: false },
  ];

  // Mock Staff List
  const staff = [
    { id: 1, name: "Anjali Staff", role: "Nurse", mobile: "9876543210", onLeave: false },
    { id: 2, name: "Vikas Staff", role: "Compounder", mobile: "9988776655", onLeave: true },
    { id: 3, name: "Meena Staff", role: "Receptionist", mobile: "9090909090", onLeave: false },
  ];

  const saveAssignment = () => {
    if (!selectedDoctor || !selectedStaff || !timeSlot) {
      alert("Please fill all fields");
      return;
    }

    const newAssign = {
      id: Date.now(),
      doctor: doctors.find((d) => d.id === Number(selectedDoctor)),
      staff: staff.find((s) => s.id === Number(selectedStaff)),
      timeSlot,
    };

    setAssignments([...assignments, newAssign]);

    setSelectedDoctor("");
    setSelectedStaff("");
    setTimeSlot("");
  };

  return (
    <div className="container py-4">
      <h3 className="mb-3 text-center text-md-start">Assign Staff to Doctor</h3>

      {/* Assign Form */}
      <div className="card p-3 shadow-sm mb-4">
        <div className="row gy-3">

          {/* Doctor Dropdown */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold">Select Doctor</label>
            <select
              className="form-select"
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
            >
              <option value="">-- Choose Doctor --</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialty}) {d.onLeave ? " - On Leave ❗" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Staff Dropdown */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold">Select Staff</label>
            <select
              className="form-select"
              value={selectedStaff}
              onChange={(e) => setSelectedStaff(e.target.value)}
            >
              <option value="">-- Choose Staff --</option>
              {staff.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.role}) - {s.mobile}{" "}
                  {s.onLeave ? " - On Leave ❗" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Time Slot */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold">Time Slot</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 10:00 AM - 2:00 PM"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
            />
          </div>

        </div>

        <button className="btn btn-primary mt-3 w-100" onClick={saveAssignment}>
          Assign Staff
        </button>
      </div>

      {/* Assigned List */}
      <div className="card p-3 shadow-sm">
        <h5 className="mb-3">Assigned Staff List</h5>

        {/* Responsive Table Wrapper */}
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Doctor</th>
                <th>Staff</th>
                <th>Mobile</th>
                <th>Time Slot</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {assignments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No assignments yet
                  </td>
                </tr>
              ) : (
                assignments.map((a, index) => (
                  <tr key={a.id}>
                    <td>{index + 1}</td>

                    <td>
                      {a.doctor.name}
                      <br />
                      <span className="text-muted">{a.doctor.specialty}</span>
                    </td>

                    <td>
                      {a.staff.name}
                      <br />
                      <span className="text-muted">{a.staff.role}</span>
                    </td>

                    <td>
                      <b>{a.staff.mobile}</b>
                    </td>

                    <td>{a.timeSlot}</td>

                    <td>
                      {a.doctor.onLeave
                        ? "Doctor On Leave ❗"
                        : a.staff.onLeave
                        ? "Staff On Leave ❗"
                        : "Active"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
