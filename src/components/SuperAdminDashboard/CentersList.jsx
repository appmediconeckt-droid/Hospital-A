import { useState } from "react";

export default function CentersList() {
  const centers = [
    { id: 1, name: "Mulund Clinic", city: "Mumbai", phone: "9876543210" },
    { id: 2, name: "Andheri Health Center", city: "Mumbai", phone: "9988776655" },
    { id: 3, name: "Pune Care Center", city: "Pune", phone: "9871200456" },
    { id: 4, name: "Thane Diagnostic Lab", city: "Thane", phone: "7712348899" },
    { id: 5, name: "Navi Mumbai Clinic", city: "Navi Mumbai", phone: "8899001122" },
    { id: 6, name: "Borivali Medicare", city: "Mumbai", phone: "7766554433" },
    { id: 7, name: "Kalyan Multispeciality", city: "Kalyan", phone: "9080706050" },
    { id: 8, name: "Dadar City Clinic", city: "Mumbai", phone: "9090909090" },
    { id: 9, name: "Worli Health Point", city: "Mumbai", phone: "8123456789" },
    { id: 10, name: "Vashi Family Care", city: "Navi Mumbai", phone: "9008007006" },
  ];

  const [search, setSearch] = useState("");

  // FILTER LOGIC
  const filteredCenters = centers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  return (
    <div className=" p-4 p-md-4">

      {/* Header + Search Row */}
      <div className="d-flex flex-column  justify-content-between  mb-3">
        <h3 className="fw-bold mb-2 mb-md-0">All Centers</h3>

        <input
          type="text"
          className="form-control w-100 w-md-50"
          placeholder="Search by name, city, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Responsive Table */}
      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-primary">
            <tr>
              <th>S.No.</th>
              <th>Center Name</th>
              <th>City</th>
              <th>Phone</th>
            </tr>
          </thead>

          <tbody>
            {filteredCenters.map((c, i) => (
              <tr key={c.id}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>{c.city}</td>
                <td>{c.phone}</td>
              </tr>
            ))}

            {filteredCenters.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-danger fw-bold">
                  No center found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
