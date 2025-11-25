import React, { useState } from "react";

export default function StaffAssignList() {
  const [search, setSearch] = useState("");

  const data = [
    {
      id: 1,
      name: "Sanjay Sutar",
      phone: "9876543210",
      role: "Nurse",
      shift: "9:00 AM - 3:00 PM",
      joined: "2022-01-10",
      status: "Active",
    },
    {
      id: 2,
      name: "Kavita Patil",
      phone: "9988776655",
      role: "Receptionist",
      shift: "4:00 PM - 9:00 PM",
      joined: "2023-04-05",
      status: "Active",
    },
    {
      id: 3,
      name: "Ajinkya More",
      phone: "9123456780",
      role: "Helper",
      shift: "10:00 AM - 2:00 PM",
      joined: "2021-11-28",
      status: "Leave",
    },
    {
      id: 4,
      name: "Priya Khandekar",
      phone: "9090909090",
      role: "Nurse",
      shift: "9:00 AM - 3:00 PM",
      joined: "2020-12-12",
      status: "Busy",
    },
    {
      id: 5,
      name: "Rahul Deshmukh",
      phone: "9911223344",
      role: "Helper",
      shift: "4:00 PM - 9:00 PM",
      joined: "2023-09-15",
      status: "Active",
    },
  ];

  // 👉 FILTER DATA BASED ON SEARCH
  const filteredData = data.filter((item) => {
    const value = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(value) ||
      item.role.toLowerCase().includes(value) ||
      item.phone.includes(value) ||
      item.status.toLowerCase().includes(value)
    );
  });

  const getStatusClass = (status) => {
    if (status === "Active") return "badge bg-success";
    if (status === "Leave") return "badge bg-warning text-dark";
    if (status === "Busy") return "badge bg-secondary";
    return "badge bg-light text-dark";
  };

  return (
    <div className="p-4 py-4">
      <h2 className="fw-bold mb-4 text-primary">Assigned Staff List</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search staff by name, role, status, number..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="table-responsive shadow-sm rounded bg-white p-3">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Shift</th>
              <th>Joined</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((s, i) => (
                <tr key={i}>
                  <td className="fw-bold">{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.phone}</td>
                  <td>{s.role}</td>
                  <td>{s.shift}</td>
                  <td>{s.joined}</td>
                  <td>
                    <span className={getStatusClass(s.status)}>{s.status}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-danger">
                  No matching staff found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
