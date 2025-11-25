import { useState } from "react";

export default function StaffList() {
  const staffData = [
    { id: 1, name: "Rohit Sharma", role: "Nurse", phone: "9876543210", city: "Mumbai", email: "rohit@nmc.com" },
    { id: 2, name: "Sneha Patil", role: "Receptionist", phone: "9988776655", city: "Pune", email: "sneha@pcc.com" },
    { id: 3, name: "Amit Verma", role: "Lab Technician", phone: "9898123456", city: "Thane", email: "amit@tcl.com" },
    { id: 4, name: "Karan Mehta", role: "Accountant", phone: "7766554433", city: "Navi Mumbai", email: "karan@nmc.com" },
    { id: 5, name: "Neha Shah", role: "Nurse", phone: "9012332211", city: "Andheri", email: "neha@ahc.com" },
    { id: 6, name: "Pooja Rawat", role: "Pharmacist", phone: "9077665544", city: "Dadar", email: "pooja@dcc.com" },
    { id: 7, name: "Vikram Singh", role: "Security", phone: "9988001122", city: "Kalyan", email: "vikram@kc.com" },
    { id: 8, name: "Nikita Rao", role: "Assistant", phone: "9123456780", city: "Mulund", email: "nikita@mc.com" },
    { id: 9, name: "Aditya Jain", role: "Support Staff", phone: "9900112233", city: "Worli", email: "aditya@wc.com" },
    { id: 10, name: "Komal Singh", role: "Receptionist", phone: "9800776655", city: "Borivali", email: "komal@bcc.com" },
  ];

  const [search, setSearch] = useState("");

  // filter using ANY field
  const filtered = staffData.filter((s) =>
    Object.values(s).some((value) =>
      value.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className=" p-4">
      <h3 className="fw-bold mb-3 text-primary">All Staff</h3>

      {/* Search Bar */}
      <input
        type="text"
        className="form-control mb-3 shadow-sm"
        placeholder="Search by name, role, phone, city, email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Responsive Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped shadow-sm">
          <thead className="table-info">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Role</th>
              <th>Phone</th>
              <th>City</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.role}</td>
                <td>{s.phone}</td>
                <td>{s.city}</td>
                <td>{s.email}</td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted">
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
