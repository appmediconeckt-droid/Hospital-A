import React, { useEffect, useState, useMemo } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import "bootstrap/dist/css/bootstrap.min.css";

/**
 * DoctorCalendar (Per-day timing support + Date-click modal)
 * - Each selected day in week modal can have its own set of timing rows
 * - Clicking any date opens a modal to create multiple timing rows for that exact date
 * - One schedule per date per center enforced
 * - Past dates/weeks blocked
 * - Responsive + Bootstrap-friendly
 *
 * Drop this component (DoctorCalendar.jsx) into your React app. Keep FullCalendar + Bootstrap installed.
 */

export default function DoctorCalendar() {
  const centers = ["City Hospital", "Heart Center", "Ortho Center"];

  const [schedules, setSchedules] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState("");
  const [weekValue, setWeekValue] = useState("");

  // selectedDays array (week modal) and a mapping day => timing rows
  const [selectedDays, setSelectedDays] = useState([]);
  const [dayTimings, setDayTimings] = useState({});

  // Add / Edit modals
  const [showAddModal, setShowAddModal] = useState(false); // week modal
  const [showDateModal, setShowDateModal] = useState(false); // modal when clicking a date
  const [activeDateForModal, setActiveDateForModal] = useState(""); // ISO date string e.g. 2025-11-25
  const [dateModalCenter, setDateModalCenter] = useState("");
  const [dateModalRows, setDateModalRows] = useState([{ start: "09:00", end: "12:00" }]);

  const [eventDetail, setEventDetail] = useState(null);

  const daysList = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  useEffect(() => {
    const raw = localStorage.getItem("doctor_calendar_schedules");
    if (raw) {
      try {
        setSchedules(JSON.parse(raw));
      } catch {
        setSchedules([]);
      }
    }
  }, []);

  const persist = (next) => {
    setSchedules(next);
    localStorage.setItem("doctor_calendar_schedules", JSON.stringify(next));
  };

  function getDateOfISOWeek(week, year) {
    const simple = new Date(Date.UTC(year, 0, 1 + (week - 1) * 7));
    const dow = simple.getUTCDay();
    const ISOweekStart = new Date(simple);
    const diff = dow <= 4 ? dow - 1 : dow - 8;
    ISOweekStart.setUTCDate(simple.getUTCDate() - diff);
    return new Date(
      ISOweekStart.getUTCFullYear(),
      ISOweekStart.getUTCMonth(),
      ISOweekStart.getUTCDate()
    );
  }

  function mondayFromWeekString(weekStr) {
    if (!weekStr) return null;
    const [yearPart, weekPart] = weekStr.split("-W");
    if (!yearPart || !weekPart) return null;
    const year = parseInt(yearPart, 10);
    const week = parseInt(weekPart, 10);
    if (isNaN(year) || isNaN(week)) return null;
    return getDateOfISOWeek(week, year);
  }

  const dayOffsetFromMonday = {
    Monday: 0,
    Tuesday: 1,
    Wednesday: 2,
    Thursday: 3,
    Friday: 4,
    Saturday: 5,
    Sunday: 6,
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const schedulesForCenter = useMemo(() => {
    if (!selectedCenter) return [];
    return schedules.filter((s) => s.center === selectedCenter);
  }, [schedules, selectedCenter]);

  const eventsForCalendar = schedulesForCenter.map((s) => ({
    id: String(s.id),
    title: `${s.center} (${s.start} - ${s.end})`,
    start: `${s.date}T${s.start}`,
    end: `${s.date}T${s.end}`,
    extendedProps: { ...s },
  }));

  const blockedWeeksForCenter = useMemo(() => {
    const set = new Set();
    schedules
      .filter((s) => s.center === selectedCenter)
      .forEach((s) => {
        const date = new Date(s.date);
        const oneJan = new Date(date.getFullYear(), 0, 1);
        const week = Math.ceil(
          ((date - oneJan) / 86400000 + oneJan.getDay() + 1) / 7
        );
        set.add(`${date.getFullYear()}-W${String(week).padStart(2, "0")}`);
      });
    return set;
  }, [schedules, selectedCenter]);

  const handleDateClick = (info) => {
    const clickedDate = new Date(info.dateStr);
    clickedDate.setHours(0, 0, 0, 0);

    if (clickedDate < today) {
      alert("Cannot create schedules in the past.");
      return;
    }

    // If the top-level selectedCenter is set, default date modal to that center
    setDateModalCenter(selectedCenter || "");
    setActiveDateForModal(info.dateStr);
    setDateModalRows([{ start: "09:00", end: "12:00" }]);
    setShowDateModal(true);
  };

  // Toggle day selection (week modal). When enabling a day, create default timing row if none exists.
  const toggleDay = (dayName) => {
    setSelectedDays((prev) => {
      if (prev.includes(dayName)) {
        // remove
        const next = prev.filter((d) => d !== dayName);
        setDayTimings((prevMap) => {
          const copy = { ...prevMap };
          delete copy[dayName];
          return copy;
        });
        return next;
      } else {
        // add
        setDayTimings((prevMap) => ({
          ...prevMap,
          [dayName]: prevMap[dayName] ? prevMap[dayName] : [{ start: "09:00", end: "12:00" }],
        }));
        return [...prev, dayName];
      }
    });
  };

  const updateTimingForDay = (day, idx, key, value) => {
    setDayTimings((prev) => {
      const arr = (prev[day] || []).slice();
      arr[idx] = { ...arr[idx], [key]: value };
      return { ...prev, [day]: arr };
    });
  };

  const addTimingRowForDay = (day) => {
    setDayTimings((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), { start: "", end: "" }],
    }));
  };

  const removeTimingRowForDay = (day, idx) => {
    setDayTimings((prev) => {
      const arr = (prev[day] || []).slice();
      arr.splice(idx, 1);
      return { ...prev, [day]: arr };
    });
  };

  const handleSaveWeekSchedules = () => {
    if (!selectedCenter) return alert("Please select a center first.");
    if (!weekValue) return alert("Please select a week.");
    if (!selectedDays.length) return alert("Please select at least one day in the week.");

    const mondayDate = mondayFromWeekString(weekValue);
    if (!mondayDate) return alert("Invalid week selected.");
    mondayDate.setHours(0, 0, 0, 0);
    if (mondayDate < today) return alert("Cannot schedule in past weeks.");
    if (blockedWeeksForCenter.has(weekValue))
      return alert("This week already has schedules and is blocked for the selected center.");

    // Validate timings for each selected day
    for (const d of selectedDays) {
      const rows = dayTimings[d] || [];
      if (!rows.length) return alert(`Please add at least one timing for ${d}.`);
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        if (!r.start || !r.end) return alert(`${d} - Timing row ${i + 1}: start and end required.`);
        if (r.start >= r.end) return alert(`${d} - Timing row ${i + 1}: start must be before end.`);
      }
    }

    const existingDatesSet = new Set(schedulesForCenter.map((s) => s.date));
    const newSchedules = [];
    const conflicts = [];

    selectedDays.forEach((dayName) => {
      const offset = dayOffsetFromMonday[dayName];
      const dateObj = new Date(mondayDate);
      dateObj.setDate(mondayDate.getDate() + offset);

      const yyyy = dateObj.getFullYear();
      const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
      const dd = String(dateObj.getDate()).padStart(2, "0");
      const isoDate = `${yyyy}-${mm}-${dd}`;

      if (existingDatesSet.has(isoDate)) {
        conflicts.push(isoDate);
        return;
      }

      const rows = dayTimings[dayName] || [];
      // For each timing row on that day, create a schedule entry
      rows.forEach((t) => {
        newSchedules.push({
          id: `${Date.now()}_${Math.random()}`,
          date: isoDate,
          center: selectedCenter,
          start: t.start,
          end: t.end,
        });
      });
    });

    if (conflicts.length) {
      alert(
        `Cannot add schedules for these date(s) as they already exist for ${selectedCenter}: ${conflicts.join(", ")}`
      );
      return;
    }

    persist([...schedules, ...newSchedules]);

    // reset modal state
    setSelectedDays([]);
    setDayTimings({});
    setShowAddModal(false);
    setWeekValue("");
  };

  const handleDeleteSchedule = (id) => {
    if (!window.confirm("Delete this schedule?")) return;
    persist(schedules.filter((s) => s.id !== id));
  };

  const handleEventClick = (info) => {
    const p = info.event.extendedProps;
    setEventDetail({
      id: p.id,
      date: p.date,
      center: p.center,
      start: p.start,
      end: p.end,
    });
  };

  // --- Date modal helpers (for option B) ---
  const dateModalAddRow = () => {
    setDateModalRows((prev) => [...prev, { start: "", end: "" }]);
  };
  const dateModalUpdateRow = (idx, key, value) => {
    setDateModalRows((prev) => {
      const copy = prev.slice();
      copy[idx] = { ...copy[idx], [key]: value };
      return copy;
    });
  };
  const dateModalRemoveRow = (idx) => {
    setDateModalRows((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSaveDateModal = () => {
    if (!dateModalCenter) return alert("Please select a center for this appointment.");
    if (!activeDateForModal) return alert("No date selected.");

    // validate rows
    for (let i = 0; i < dateModalRows.length; i++) {
      const r = dateModalRows[i];
      if (!r.start || !r.end) return alert(`Row ${i + 1}: start and end required.`);
      if (r.start >= r.end) return alert(`Row ${i + 1}: start must be before end.`);
    }

    // check existing schedules for that date & center
    const existingForDateCenter = schedules.filter(
      (s) => s.date === activeDateForModal && s.center === dateModalCenter
    );
    if (existingForDateCenter.length > 0) {
      alert(`This date already has schedules for ${dateModalCenter}.`);
      return;
    }

    const newEntries = dateModalRows.map((r) => ({
      id: `${Date.now()}_${Math.random()}`,
      date: activeDateForModal,
      center: dateModalCenter,
      start: r.start,
      end: r.end,
    }));

    persist([...schedules, ...newEntries]);

    setShowDateModal(false);
    setActiveDateForModal("");
    setDateModalRows([{ start: "09:00", end: "12:00" }]);
  };

  const modalStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1060,
    padding: 12,
  };

  return (
    <div className="p-3 p-md-4">
      <style>{`
        :root{ --primary-700:#0b5ed7; --primary-500:#0d6efd; --muted:#6c757d; }
        .dc-card{ border-radius:12px; box-shadow:0 8px 26px rgba(11,93,139,0.06); }
        .day-chip{ border-radius:8px; margin-right:6px; }
        @media (max-width:767.98px){ .center-select{ width:100%; } }
      `}</style>

      <div className="doctor-shell">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
          <div className="d-flex gap-3 align-items-center">
            <h5 style={{ color: "var(--primary-700)", margin: 0 }}>Schedule</h5>
            <select
              className="form-select form-select-sm center-select"
              value={selectedCenter}
              onChange={(e) => setSelectedCenter(e.target.value)}
            >
              <option value="">-- Select Center --</option>
              {centers.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="d-flex gap-2 mt-2 mt-md-0">
            <button className="btn btn-outline-secondary btn-sm" onClick={() => setSelectedCenter("")}>Clear Center</button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                if (!selectedCenter) return alert("Please select a center first to add week timings.");
                setShowAddModal(true);
              }}
            >
              + Add Week Timings
            </button>
          </div>
        </div>

        <div className="card dc-card mb-3">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <h6 className="mb-0">Calendar {selectedCenter ? <small className="text-muted">— {selectedCenter}</small> : null}</h6>
              {!selectedCenter && <small className="text-muted">Select a center to view schedules</small>}
            </div>

            <div style={{ minHeight: 340 }}>
              <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth timeGridWeek timeGridDay" }}
                events={eventsForCalendar}
                eventClick={handleEventClick}
                dateClick={handleDateClick}
                height="auto"
                dayMaxEvents={true}
                editable={false}
                selectable={true}
              />
            </div>
          </div>
        </div>

        <div className="card dc-card mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Scheduled Timings {selectedCenter ? <small className="text-muted">- {selectedCenter}</small> : null}</h6>
              <div className="text-muted small">Schedules are center-specific. Past dates disabled.</div>
            </div>

            {schedulesForCenter.length === 0 ? (
              <p className="text-muted mb-0">No schedules added yet for the selected center.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-bordered table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: 140 }}>Date</th>
                      <th>Center</th>
                      <th style={{ width: 110 }}>Start</th>
                      <th style={{ width: 110 }}>End</th>
                      <th style={{ width: 90 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedulesForCenter.map((s) => (
                      <tr key={s.id}>
                        <td>{s.date}</td>
                        <td>{s.center}</td>
                        <td>{s.start}</td>
                        <td>{s.end}</td>
                        <td>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDeleteSchedule(s.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Week modal (unchanged behavior) */}
        {showAddModal && (
          <div style={modalStyle}>
            <div className="modal-fade bg-white rounded shadow-sm p-3" style={{ width: "100%", maxWidth: 980, maxHeight: "90vh", overflowY: "auto" }}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Add Week Timings <small className="text-muted">{selectedCenter}</small></h5>
                <div>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setShowAddModal(false)}>Close</button>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label">Select Week</label>
                  <input
                    type="week"
                    className="form-control"
                    value={weekValue}
                    onChange={(e) => {
                      const mondayDate = mondayFromWeekString(e.target.value);
                      if (!mondayDate) return;
                      mondayDate.setHours(0, 0, 0, 0);
                      if (mondayDate < today) {
                        alert("Cannot select a past week.");
                        return;
                      }
                      if (blockedWeeksForCenter.has(e.target.value)) {
                        alert("This week already has schedules and is blocked for this center.");
                        return;
                      }
                      setWeekValue(e.target.value);
                    }}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label">Days</label>
                  <div className="d-flex flex-wrap gap-2">
                    {daysList.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={`btn btn-sm day-chip ${selectedDays.includes(d) ? "btn-primary" : "btn-outline-primary"}`}
                        onClick={() => toggleDay(d)}
                      >
                        {d.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Per-day timing editors */}
              {selectedDays.map((day) => (
                <div key={day} className="mb-3 p-2" style={{ border: "1px solid rgba(0,0,0,0.04)", borderRadius: 8 }}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <strong>{day}</strong>
                    <div>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => addTimingRowForDay(day)}>+ Add Timing</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => toggleDay(day)}>Remove Day</button>
                    </div>
                  </div>

                  {(dayTimings[day] || []).map((row, idx) => (
                    <div key={idx} className="row g-2 align-items-end mb-2">
                      <div className="col-12 col-md-5">
                        <label className="form-label small mb-1">Center</label>
                        <input className="form-control" value={selectedCenter} disabled />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label small mb-1">Start</label>
                        <input type="time" className="form-control" value={row.start} onChange={(e) => updateTimingForDay(day, idx, "start", e.target.value)} />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label small mb-1">End</label>
                        <input type="time" className="form-control" value={row.end} onChange={(e) => updateTimingForDay(day, idx, "end", e.target.value)} />
                      </div>
                      <div className="col-12 col-md-1 d-flex justify-content-end">
                        {(dayTimings[day] || []).length > 1 && (
                          <button className="btn btn-sm btn-danger" onClick={() => removeTimingRowForDay(day, idx)}>X</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="d-flex justify-content-end gap-2 mt-2">
                <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSaveWeekSchedules}>Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Date modal (new): Opened when clicking a date on calendar */}
        {showDateModal && (
          <div style={modalStyle}>
            <div className="modal-fade bg-white rounded shadow-sm p-3" style={{ width: "100%", maxWidth: 760, maxHeight: "90vh", overflowY: "auto" }}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Add Schedules for {activeDateForModal}</h5>
                <div>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setShowDateModal(false)}>Close</button>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-md-6">
                  <label className="form-label">Center</label>
                  <select className="form-select form-select-sm" value={dateModalCenter} onChange={(e) => setDateModalCenter(e.target.value)}>
                    <option value="">-- Select Center --</option>
                    {centers.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label">Date</label>
                  <input className="form-control" value={activeDateForModal} disabled />
                </div>
              </div>

              <div className="mb-2">
                <strong>Timings</strong>
                <div className="small text-muted">Add one or more time rows for this date.</div>
              </div>

              {dateModalRows.map((row, idx) => (
                <div key={idx} className="row g-2 align-items-end mb-2">
                  <div className="col-6 col-md-5">
                    <label className="form-label small mb-1">Start</label>
                    <input type="time" className="form-control" value={row.start} onChange={(e) => dateModalUpdateRow(idx, "start", e.target.value)} />
                  </div>
                  <div className="col-6 col-md-5">
                    <label className="form-label small mb-1">End</label>
                    <input type="time" className="form-control" value={row.end} onChange={(e) => dateModalUpdateRow(idx, "end", e.target.value)} />
                  </div>
                  <div className="col-12 col-md-2 d-flex justify-content-end">
                    {dateModalRows.length > 1 && (
                      <button className="btn btn-sm btn-danger" onClick={() => dateModalRemoveRow(idx)}>X</button>
                    )}
                  </div>
                </div>
              ))}

              <div className="d-flex justify-content-start gap-2 mb-3">
                <button className="btn btn-sm btn-outline-primary" onClick={dateModalAddRow}>+ Add Timing</button>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-2">
                <button className="btn btn-secondary" onClick={() => setShowDateModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSaveDateModal}>Save</button>
              </div>
            </div>
          </div>
        )}

        {eventDetail && (
          <div style={modalStyle}>
            <div className="modal-fade bg-white rounded shadow-sm p-3" style={{ width: "100%", maxWidth: 420 }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="m-0">Event Details</h6>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => setEventDetail(null)}>Close</button>
              </div>
              <div>
                <p><strong>Date:</strong> {eventDetail.date}</p>
                <p><strong>Center:</strong> {eventDetail.center}</p>
                <p><strong>Start:</strong> {eventDetail.start}</p>
                <p><strong>End:</strong> {eventDetail.end}</p>
              </div>
              <div className="d-flex justify-content-end gap-2 mt-2">
                <button className="btn btn-danger" onClick={() => { handleDeleteSchedule(eventDetail.id); setEventDetail(null); }}>Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
