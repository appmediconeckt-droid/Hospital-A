import { Link } from "react-router-dom";

export default function AppointmentList({ appointments, onSelect }) {
  return (
    <div className="card p-4 shadow-sm">
      <h5 className="fw-bold mb-3">Today's Appointments</h5>

      {appointments.map((a) => (
        <div
          key={a.id}
          className="border rounded p-2 mb-2 d-flex justify-content-between align-items-center"
          style={{ cursor: "pointer" }}
        >
          <div onClick={() => onSelect(a)}>
            <h6 className="fw-bold mb-1">{a.name}</h6>
            <p className="mb-0 text-muted">
              {a.problem} • {a.time}
            </p>
          </div>

          {/* CHAT BUTTON */}
          <Link to={`/doctorchat/${a.id}`} className="btn btn-primary btn-sm">
            💬 Chat
          </Link>
        </div>
      ))}
    </div>
  );
}
