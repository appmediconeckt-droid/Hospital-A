import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Appointments() {
  const navigate = useNavigate();
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // ⬅ Added Center Name
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      center: "City Center A",
      patientName: "Rahul Sharma",
      age: 28,
      problem: "Fever, Body Pain",
      history: "Fever repeated 2 times last month",
      bookedAt: "2025-11-18 08:10",
      time: "08:00 AM",
      status: "Pending",
    },
    {
      id: 2,
      center: "City Center B",
      patientName: "Priya Verma",
      age: 34,
      problem: "Back Pain",
      history: "Back pain for 1 year",
      bookedAt: "2025-11-18 09:15",
      time: "09:00 AM",
      status: "Pending",
    },
    {
      id: 3,
      center: "City Center A",
      patientName: "Vikas Singh",
      age: 40,
      problem: "Migraine",
      history: "Headache 5 months",
      bookedAt: "2025-11-18 10:25",
      time: "10:00 AM",
      status: "Completed",
    },
  ]);

  // Unique centers
  const centers = [...new Set(appointments.map((a) => a.center))];

  // Selected center State
  const [selectedCenter, setSelectedCenter] = useState("All");

  // Filter by Center
  const filteredAppointments =
    selectedCenter === "All"
      ? appointments
      : appointments.filter((a) => a.center === selectedCenter);

  // Group appointments by time slot
  const grouped = filteredAppointments.reduce((acc, item) => {
    if (!acc[item.time]) acc[item.time] = [];
    acc[item.time].push(item);
    return acc;
  }, {});

  // Mark as Completed
  const markCompleted = (id) => {
    const updated = appointments.map((a) =>
      a.id === id ? { ...a, status: "Completed" } : a
    );
    setAppointments(updated);
  };

  return (
    <div className="p-4">

      <h2 className="text-2xl fw-bold mb-4 text-primary">
        Appointments
      </h2>

      {/* 🔵 CENTER DROPDOWN */}
      <div className="mb-3">
        <label className="fw-bold mb-2">Select Center:</label>
        <select
          className="form-select"
          value={selectedCenter}
          onChange={(e) => setSelectedCenter(e.target.value)}
        >
          <option value="All">All Centers</option>
          {centers.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="alert alert-info fw-bold">
        Total Appointments: {filteredAppointments.length}
      </div>

      {/* TIME GROUPS */}
      {Object.keys(grouped).map((time) => (
        <div key={time} className="mb-4">

          <h4 className="fw-bold text-primary mb-2">⏰ {time}</h4>

          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Patient</th>
                  <th>Age</th>
                  <th>Problem</th>
                  <th>Center</th>
                  <th>Status</th>
                  <th>View</th>
                  <th>Chat</th>
                  <th>Complete</th>
                </tr>
              </thead>

              <tbody>
                {grouped[time].map((a) => (
                  <tr key={a.id}>
                    <td>{a.patientName}</td>
                    <td>{a.age}</td>
                    <td>{a.problem}</td>
                    <td>{a.center}</td>

                    {/* Status */}
                    <td>
                      {a.status === "Completed" ? (
                        <span className="badge bg-success">Completed</span>
                      ) : (
                        <span className="badge bg-warning text-dark">
                          Pending
                        </span>
                      )}
                    </td>

                    {/* View */}
                    <td>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedAppointment(a)}
                      >
                        View
                      </button>
                    </td>

                    {/* Chat */}
                    <td>
                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() => navigate(`/chat/${a.id}`)}
                      >
                        💬
                      </button>
                    </td>

                    {/* Mark Complete */}
                    <td>
                      {a.status === "Pending" ? (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => markCompleted(a.id)}
                        >
                          Mark Complete
                        </button>
                      ) : (
                        <button className="btn btn-secondary btn-sm" disabled>
                          Done
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Drawer */}
      {selectedAppointment && (
        <div
          className="position-fixed top-0 end-0 bg-white shadow p-4"
          style={{ width: "350px", height: "100vh", overflowY: "auto" }}
        >
          <button
            className="btn btn-sm btn-danger mb-3"
            onClick={() => setSelectedAppointment(null)}
          >
            Close
          </button>

          <h4 className="fw-bold mb-3">Patient Details</h4>

          <p><strong>Name:</strong> {selectedAppointment.patientName}</p>
          <p><strong>Age:</strong> {selectedAppointment.age}</p>
          <p><strong>Problem:</strong> {selectedAppointment.problem}</p>
          <p><strong>History:</strong> {selectedAppointment.history}</p>
          <p><strong>Booked At:</strong> {selectedAppointment.bookedAt}</p>
          <p><strong>Slot:</strong> {selectedAppointment.time}</p>
          <p><strong>Center:</strong> {selectedAppointment.center}</p>

          <button
            className="btn btn-success mt-3 w-100"
            onClick={() => navigate(`/chat/${selectedAppointment.id}`)}
          >
            Open Full Chat
          </button>
        </div>
      )}

    </div>
  );
}
