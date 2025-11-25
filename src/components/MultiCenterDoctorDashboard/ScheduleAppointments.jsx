import { useState } from "react";

export default function ScheduleAppointments() {
  // List of Centers
  const centers = [
    "City Center A",
    "City Center B",
    "City Center C",
    "Main Hospital",
    "Express Clinic",
  ];

  // Selected Center
  const [selectedCenter, setSelectedCenter] = useState("");

  // All center-wise schedules
  const [schedules, setSchedules] = useState({});

  // Form states
  const [form, setForm] = useState({
    date: "",
    startTime: "",
    hours: "",
    maxPatients: "",
    treatmentTime: "", // NEW FIELD
  });

  // Convert Time → Minutes
  const timeToMinutes = (time) => {
    const [h, m] = time.split(":");
    return parseInt(h) * 60 + parseInt(m);
  };

  // Convert Minutes → Time
  const minutesToTime = (min) => {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };

  // Generate Slots (1 hour gap)
  const generateSlots = (start, hours) => {
    let slots = [];
    let startMin = timeToMinutes(start);

    for (let i = 0; i < hours; i++) {
      let slotTime = minutesToTime(startMin + i * 60);
      slots.push(slotTime);
    }

    return slots;
  };

  // Save Schedule
  const addSchedule = () => {
    if (
      !selectedCenter ||
      !form.date ||
      !form.startTime ||
      !form.hours ||
      !form.maxPatients ||
      !form.treatmentTime
    ) {
      alert("⚠ Please fill all fields");
      return;
    }

    const slots = generateSlots(form.startTime, parseInt(form.hours));

    const newSchedule = {
      date: form.date,
      slots: slots.map((s) => ({
        time: s,
        treatmentTime: form.treatmentTime, // store treatment time
        maxPatients: form.maxPatients,
        booked: 0,
      })),
    };

    setSchedules((prev) => ({
      ...prev,
      [selectedCenter]: [...(prev[selectedCenter] || []), newSchedule],
    }));

    setForm({
      date: "",
      startTime: "",
      hours: "",
      maxPatients: "",
      treatmentTime: "",
    });
  };

  return (
    <div className="p-4">
      <h2 className="fw-bold text-primary mb-4">
        Appointment Scheduler (Multi-Center)
      </h2>

      {/* SELECT CENTER */}
      <div className="mb-4">
        <label className="fw-bold">Select Center:</label>
        <select
          className="form-select mt-1"
          value={selectedCenter}
          onChange={(e) => setSelectedCenter(e.target.value)}
        >
          <option value="">-- Choose Center --</option>
          {centers.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* FORM */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="fw-bold mb-3">Create New Schedule</h5>

        <div className="row">
          {/* Date */}
          <div className="col-md-3 mb-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          {/* Start Time */}
          <div className="col-md-3 mb-3">
            <label className="form-label">Start Time</label>
            <input
              type="time"
              className="form-control"
              value={form.startTime}
              onChange={(e) =>
                setForm({ ...form, startTime: e.target.value })
              }
            />
          </div>

          {/* Working Hours */}
          <div className="col-md-3 mb-3">
            <label className="form-label">Total Hours</label>
            <select
              className="form-select"
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
            >
              <option value="">Select Hours</option>
              <option value="2">2 Hours</option>
              <option value="4">4 Hours</option>
              <option value="6">6 Hours</option>
              <option value="8">8 Hours</option>
            </select>
          </div>

          {/* Slot Capacity */}
          <div className="col-md-3 mb-3">
            <label className="form-label">Max Patients / Slot</label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 5"
              value={form.maxPatients}
              onChange={(e) =>
                setForm({ ...form, maxPatients: e.target.value })
              }
            />
          </div>

          {/* Treatment Time per Patient */}
          <div className="col-md-3 mb-3">
            <label className="form-label">Treatment Time (Minutes)</label>
            <input
              type="number"
              className="form-control"
              placeholder="e.g. 20"
              value={form.treatmentTime}
              onChange={(e) =>
                setForm({ ...form, treatmentTime: e.target.value })
              }
            />
          </div>
        </div>

        <button className="btn btn-primary mt-2" onClick={addSchedule}>
          Add Schedule
        </button>
      </div>

      {/* OUTPUT */}
      {selectedCenter && (
        <div className="card p-3 shadow-sm">
          <h5 className="fw-bold mb-3">{selectedCenter} – Scheduled Slots</h5>

          {!schedules[selectedCenter] ||
          schedules[selectedCenter].length === 0 ? (
            <p className="text-muted">No schedule added yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered mt-2">
                <thead className="table-dark">
                  <tr>
                    <th>Date</th>
                    <th>Slots</th>
                  </tr>
                </thead>

                <tbody>
                  {schedules[selectedCenter].map((sch, index) => (
                    <tr key={index}>
                      <td>{sch.date}</td>

                      <td>
                        {sch.slots.map((slot, i) => (
                          <div
                            key={i}
                            className="d-flex justify-content-between border p-2 rounded mb-1"
                          >
                            <span>
                              ⏰ <b>{slot.time}</b> —  
                              <span className="text-info">
                                {slot.treatmentTime} min treatment
                              </span>
                            </span>

                            <span>
                              Capacity:{" "}
                              <b className="text-primary">
                                {slot.booked} / {slot.maxPatients}
                              </b>

                              {slot.booked >= slot.maxPatients ? (
                                <span className="badge bg-danger ms-2">
                                  Full
                                </span>
                              ) : (
                                <span className="badge bg-success ms-2">
                                  Available
                                </span>
                              )}
                            </span>
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
