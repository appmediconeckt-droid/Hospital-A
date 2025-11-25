import { useState } from "react";

export default function DoctorsList() {
  const doctors = [
    { id: 1, name: "Dr. Rohit Sharma", speciality: "Cardiologist", center: "Mulund Clinic", phone: "9876543210" },
    { id: 2, name: "Dr. Sneha Patil", speciality: "Dermatologist", center: "Pune Care Center", phone: "9822334455" },
    { id: 3, name: "Dr. Ajay Kumar", speciality: "Orthopedic", center: "Andheri Health Center", phone: "9867512390" },
    { id: 4, name: "Dr. Nisha Gupta", speciality: "Gynecologist", center: "Thane Diagnostic Lab", phone: "9933221100" },
    { id: 5, name: "Dr. Rajesh Singh", speciality: "Neurologist", center: "Navi Mumbai Clinic", phone: "9811998844" },
    { id: 6, name: "Dr. Pooja Soni", speciality: "Dentist", center: "Borivali Medicare", phone: "9898981212" },
    { id: 7, name: "Dr. Mahesh Das", speciality: "Urologist", center: "Kalyan Multispeciality", phone: "9777712345" },
    { id: 8, name: "Dr. Sunita Goyal", speciality: "ENT", center: "Dadar City Clinic", phone: "9922445566" },
    { id: 9, name: "Dr. Viraj Mehta", speciality: "Pediatrician", center: "Worli Health Point", phone: "9890909890" },
    { id: 10, name: "Dr. Alka Parmar", speciality: "Physician", center: "Vashi Family Care", phone: "9810011223" },
  ];

  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.phone.includes(search) ||
    d.speciality.toLowerCase().includes(search.toLowerCase()) ||
    d.center.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className=" p-4 ">

      <div className="d-flex flex-column justify-content-between  mb-3">
        <h4 className="fw-bold mb-2 mb-md-0  ">All Doctors</h4>

        {/* RESPONSIVE SEARCH BOX */}
        <input
          type="text"
          className="form-control w-100 w-md-50"
          placeholder="Search by name, phone, speciality, center..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* RESPONSIVE TABLE WRAPPER */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-success">
            <tr>
              <th>S.No.</th>
              <th>Doctor Name</th>
              <th>Speciality</th>
              <th>Center</th>
              <th>Phone</th>
            </tr>
          </thead>

          <tbody>
            {filteredDoctors.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
                <td>{d.name}</td>
                <td>{d.speciality}</td>
                <td>{d.center}</td>
                <td>{d.phone}</td>
              </tr>
            ))}

            {filteredDoctors.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-danger fw-bold">
                  No doctor found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
