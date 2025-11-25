import { useState } from "react";

export default function DoctorStaffList() {
  const staffList = [
    {
      id: 1,
      name: "Sanjay Sutar",
      phone: "9876543210",
      role: "Nurse",
      assignedCenter: "Andheri Health Center",
      shift: "9:00 AM - 3:00 PM",
      joined: "2022-01-10",
      status: "Active",
    },
    {
      id: 2,
      name: "Kavita Patil",
      phone: "9988776655",
      role: "Receptionist",
      assignedCenter: "Thane Clinic",
      shift: "4:00 PM - 9:00 PM",
      joined: "2023-04-05",
      status: "Active",
    },
    {
      id: 3,
      name: "Ajinkya More",
      phone: "9123456780",
      role: "Helper",
      assignedCenter: "Worli Medical Center",
      shift: "10:00 AM - 2:00 PM",
      joined: "2021-11-28",
      status: "Leave",
    },
    {
      id: 4,
      name: "Priya Khandekar",
      phone: "9090909090",
      role: "Nurse",
      assignedCenter: "Andheri Health Center",
      shift: "9:00 AM - 3:00 PM",
      joined: "2020-12-12",
      status: "Busy",
    },
    {
      id: 5,
      name: "Rahul Deshmukh",
      phone: "9911223344",
      role: "Helper",
      assignedCenter: "Thane Clinic",
      shift: "4:00 PM - 9:00 PM",
      joined: "2023-09-15",
      status: "Active",
    },
  ];

  const [search, setSearch] = useState("");

  const filtered = staffList.filter((s) =>
    Object.values(s).join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className=" p-4">
      <h3 className="fw-bold text-primary mb-3">Assigned Staff List</h3>

      {/* Search Bar */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search staff by name, role, center, number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-responsive">
        <table className="table table-bordered table-striped shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Assigned Center</th>
              <th>Shift</th>
              <th>Joined</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td className="fw-semibold">{s.name}</td>
                <td>{s.phone}</td>
                <td>{s.role}</td>
                <td>{s.assignedCenter}</td>
                <td>{s.shift}</td>
                <td>{s.joined}</td>

                <td>
                  <span
                    className={`badge rounded-pill ${
                      s.status === "Active"
                        ? "bg-success"
                        : s.status === "Leave"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td className="text-center text-muted" colSpan={8}>
                  No staff found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
