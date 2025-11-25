import { useState } from "react";

export default function PatientsList() {
  const patients = [
    { id: 1, name: "Amit Verma", age: 32, city: "Mumbai", phone: "9876543210", doctor: "Dr. Rohit Sharma" },
    { id: 2, name: "Riya Singh", age: 28, city: "Pune", phone: "9822034455", doctor: "Dr. Sneha Patil" },
    { id: 3, name: "Karan Patel", age: 40, city: "Thane", phone: "9898899001", doctor: "Dr. Ajay Kumar" },
    { id: 4, name: "Sneha Mehta", age: 22, city: "Borivali", phone: "9933445566", doctor: "Dr. Pooja Soni" },
    { id: 5, name: "Rahul Soni", age: 35, city: "Navi Mumbai", phone: "9867543210", doctor: "Dr. Rajesh Singh" },
    { id: 6, name: "Neha Shah", age: 26, city: "Andheri", phone: "9811122233", doctor: "Dr. Sunita Goyal" },
    { id: 7, name: "Vikram Rao", age: 50, city: "Dadar", phone: "9777788899", doctor: "Dr. Mahesh Das" },
    { id: 8, name: "Anjali Kapoor", age: 31, city: "Mulund", phone: "9822113344", doctor: "Dr. Rohit Sharma" },
    { id: 9, name: "Sameer Khanna", age: 37, city: "Kalyan", phone: "9890904545", doctor: "Dr. Viraj Mehta" },
    { id: 10, name: "Komal Jain", age: 29, city: "Worli", phone: "9810099001", doctor: "Dr. Alka Parmar" },
  ];

  const [search, setSearch] = useState("");

  // FILTER LOGIC
  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.city.toLowerCase().includes(search.toLowerCase()) ||
    p.doctor.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  return (
    <div className=" p-4 p-md-4">

      {/* Header + Search */}
      <div className="d-flex flex-column  justify-content-between  mb-3">
        <h3 className="fw-bold mb-2 mb-md-0">All Patients</h3>

        <input
          type="text"
          className="form-control w-100 w-md-50"
          placeholder="Search by name, phone, city, doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Responsive Table */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-warning">
            <tr>
              <th>S.No.</th>
              <th>Patient Name</th>
              <th>Age</th>
              <th>City</th>
              <th>Phone</th>
              <th>Doctor</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.city}</td>
                <td>{p.phone}</td>
                <td>{p.doctor}</td>
              </tr>
            ))}

            {filteredPatients.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-danger fw-bold">
                  No patient found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
