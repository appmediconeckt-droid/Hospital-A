import React, { useState } from "react";

export default function AssignStaffToDoctor() {
  const [selectedCenter, setSelectedCenter] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedStaff, setSelectedStaff] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [assignments, setAssignments] = useState([]);

  // ----------------------- MOCK DATA ------------------------
  const centers = [
    { id: 1, name: "City Hospital" },
    { id: 2, name: "Heart Care Center" },
    { id: 3, name: "Ortho Plus Clinic" },
  ];

  const doctors = [
    { id: 1, name: "Dr. Rohit Verma", specialty: "Cardiologist", centerId: 1, onLeave: false },
    { id: 2, name: "Dr. Neha Sharma", specialty: "Dentist", centerId: 2, onLeave: true },
    { id: 3, name: "Dr. Akash Singh", specialty: "Physician", centerId: 1, onLeave: false },
    { id: 4, name: "Dr. Mehul Jain", specialty: "Ortho", centerId: 3, onLeave: false },
  ];

  const staff = [
    { id: 1, name: "Anjali Staff", role: "Nurse", mobile: "9876543210", centerId: 1, onLeave: false },
    { id: 2, name: "Vikas Staff", role: "Compounder", mobile: "9988776655", centerId: 2, onLeave: true },
    { id: 3, name: "Meena Staff", role: "Receptionist", mobile: "9090909090", centerId: 1, onLeave: false },
    { id: 4, name: "Suman Staff", role: "Wardboy", mobile: "9090901000", centerId: 3, onLeave: false },
  ];

  // ----------------------- FILTERED LISTS ------------------------
  const filteredDoctors = doctors.filter((doc) => doc.centerId === Number(selectedCenter));
  const filteredStaff = staff.filter((st) => st.centerId === Number(selectedCenter));

  // ------------------------ SAVE ASSIGNMENT ------------------------
  const saveAssignment = () => {
    if (!selectedCenter || !selectedDoctor || !selectedStaff || !timeSlot) {
      alert("Please fill all fields");
      return;
    }

    const newAssign = {
      id: Date.now(),
      center: centers.find((c) => c.id === Number(selectedCenter)),
      doctor: doctors.find((d) => d.id === Number(selectedDoctor)),
      staff: staff.find((s) => s.id === Number(selectedStaff)),
      timeSlot,
    };

    setAssignments([...assignments, newAssign]);

    setSelectedCenter("");
    setSelectedDoctor("");
    setSelectedStaff("");
    setTimeSlot("");
  };

  return (
    <div className="p-4 py-4">
      <h3 className="mb-3 text-center text-md-start">Assign Staff to Doctor (Based on Center)</h3>

      {/* Assign Form */}
      <div className="card p-3 shadow-sm mb-4">
        <div className="row gy-3">

          {/* Center Dropdown */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold">Select Center</label>
            <select
              className="form-select"
              value={selectedCenter}
              onChange={(e) => {
                setSelectedCenter(e.target.value);
                setSelectedDoctor("");
                setSelectedStaff("");
              }}
            >
              <option value="">-- Choose Center --</option>
              {centers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Doctor Dropdown */}
          <div className="col-12 col-md-4">
            <label className="form-label fw-bold">Select Doctor</label>
            <select
              className="form-select"
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              disabled={!selectedCenter}
            >
              <option value="">-- Choose Doctor --</option>
              {filteredDoctors.map((d) => (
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
              disabled={!selectedCenter}
            >
              <option value="">-- Choose Staff --</option>
              {filteredStaff.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.role}) - {s.mobile} {s.onLeave ? " - On Leave ❗" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Time Slot */}
          <div className="col-12 col-md-12">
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

        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Center</th>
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
                  <td colSpan="7" className="text-center text-muted">
                    No assignments yet
                  </td>
                </tr>
              ) : (
                assignments.map((a, index) => (
                  <tr key={a.id}>
                    <td>{index + 1}</td>

                    <td>{a.center.name}</td>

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

                    <td><b>{a.staff.mobile}</b></td>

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
