import React from "react";

export default function StaffList() {
  // Convert time (e.g. "10:00 AM") to minutes
  const convertToMinutes = (time) => {
    const [hourMin, modifier] = time.split(" ");
    let [hours, minutes] = hourMin.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
  };

  // Calculate total working minutes
  const getTotalWorkMinutes = (workHistory) => {
    let total = 0;
    workHistory.forEach((w) => {
      const start = convertToMinutes(w.start);
      const end = convertToMinutes(w.end);
      total += end - start;
    });
    return total;
  };

  // Convert minutes to HH:MM format
  const formatTime = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}h ${mins}m`;
  };

  // Mock Staff Data
  const staffList = [
    {
      id: 1,
      name: "Anjali Staff",
      role: "Nurse",
      mobile: "9876543210",
      onLeave: false,
      workHistory: [
        { doctor: "Dr. Rohit Verma", specialty: "Cardiologist", start: "10:00 AM", end: "1:00 PM" },
        { doctor: "Dr. Akash Singh", specialty: "Physician", start: "2:00 PM", end: "5:00 PM" },
      ],
    },
    {
      id: 2,
      name: "Vikas Staff",
      role: "Compounder",
      mobile: "9988776655",
      onLeave: true,
      workHistory: [],
    },
    {
      id: 3,
      name: "Meena Staff",
      role: "Receptionist",
      mobile: "9090909090",
      onLeave: false,
      workHistory: [
        { doctor: "Dr. Neha Sharma", specialty: "Dentist", start: "9:30 AM", end: "12:00 PM" },
      ],
    },
  ];

  return (
    <div className="container py-4">
      <h3 className="mb-3 text-center text-md-start">Staff List & Work History</h3>

      <div className="card p-3 shadow-sm">
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Staff</th>
                <th>Role</th>
                <th>Mobile</th>
                <th>Work History (Today)</th>
                <th>Total Working Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {staffList.map((staff, index) => {
                const totalMinutes = getTotalWorkMinutes(staff.workHistory);

                return (
                  <tr key={staff.id}>
                    <td>{index + 1}</td>

                    {/* NAME */}
                    <td><b>{staff.name}</b></td>

                    {/* ROLE */}
                    <td>{staff.role}</td>

                    {/* MOBILE */}
                    <td><b>{staff.mobile}</b></td>

                    {/* WORK HISTORY */}
                    <td>
                      {staff.workHistory.length === 0 ? (
                        <span className="text-muted">No Work Assigned</span>
                      ) : (
                        staff.workHistory.map((w, i) => (
                          <div key={i} className="border rounded p-2 mb-2 bg-light" style={{ fontSize: "14px" }}>
                            <b>{w.doctor}</b> ({w.specialty})
                            <br />
                            <span className="text-muted">{w.start} → {w.end}</span>
                          </div>
                        ))
                      )}
                    </td>

                    {/* TOTAL WORKING TIME */}
                    <td>
                      {staff.workHistory.length === 0 ? (
                        <span className="text-muted">0h 0m</span>
                      ) : (
                        <b className="text-primary">{formatTime(totalMinutes)}</b>
                      )}
                    </td>

                    {/* STATUS */}
                    <td>
                      {staff.onLeave ? (
                        <span className="text-danger fw-bold">On Leave ❗</span>
                      ) : (
                        <span className="text-success fw-bold">Active ✔</span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {staffList.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No staff record available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
