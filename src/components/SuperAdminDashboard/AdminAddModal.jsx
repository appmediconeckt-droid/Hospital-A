// AdminAddModal.jsx
import React, { useState, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AdminAddModal({ show, onHide }) {
  const [type, setType] = useState("Single Center");
  const [searchCenter, setSearchCenter] = useState("");

  // Dummy Centers (6)
  const dummyCenters = [
    "Mumbai Clinic",
    "Thane Health Center",
    "Pune Care",
    "Nashik City Hospital",
    "Nagpur Wellness",
    "Aurangabad Clinic",
  ];

  const [selectedCenters, setSelectedCenters] = useState([]);

  const toggleCenter = (center) => {
    setSelectedCenters((prev) =>
      prev.includes(center)
        ? prev.filter((c) => c !== center)
        : [...prev, center]
    );
  };

  // 🔍 Filter Centers by Search
  const filteredCenters = useMemo(() => {
    return dummyCenters.filter((center) =>
      center.toLowerCase().includes(searchCenter.toLowerCase())
    );
  }, [searchCenter, dummyCenters]);

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog modal-xl">
        <div className="modal-content shadow-lg">

          {/* HEADER */}
          <div className="modal-header">
            <h5 className="modal-title fw-bold">Add New Admin</h5>
            <button className="btn-close" onClick={onHide}></button>
          </div>

          {/* BODY */}
          <div className="modal-body">
            <div className="row g-3">

              {/* NAME */}
              <div className="col-md-6">
                <label className="form-label">Admin Name</label>
                <input className="form-control" placeholder="Enter full name" />
              </div>

              {/* EMAIL */}
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Enter email" />
              </div>

              {/* PASSWORD */}
              <div className="col-md-6">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" placeholder="Login password" />
              </div>

              {/* PHONE */}
              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <input className="form-control" placeholder="Enter phone number" />
              </div>

              {/* GENDER */}
              <div className="col-md-6">
                <label className="form-label">Gender</label>
                <select className="form-select">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              {/* DOB */}
              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input type="date" className="form-control" />
              </div>

              {/* EXPERIENCE */}
              <div className="col-md-6">
                <label className="form-label">Experience (Years)</label>
                <input className="form-control" placeholder="e.g. 5" />
              </div>

              {/* QUALIFICATION */}
              <div className="col-md-6">
                <label className="form-label">Qualification</label>
                <input className="form-control" placeholder="e.g. MBBS, MD" />
              </div>

              {/* SPECIALIZATION */}
              <div className="col-md-6">
                <label className="form-label">Specialization</label>
                <input className="form-control" placeholder="e.g. Cardiology" />
              </div>

              {/* LICENSE NO */}
              <div className="col-md-6">
                <label className="form-label">Registration / License No.</label>
                <input className="form-control" placeholder="Enter registration number" />
              </div>

              {/* ADDRESS */}
              <div className="col-12">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows="2" placeholder="Full address"></textarea>
              </div>

              {/* IMAGE */}
              <div className="col-md-6">
                <label className="form-label">Profile Image</label>
                <input type="file" className="form-control" />
              </div>

              {/* ID PROOF */}
              <div className="col-md-6">
                <label className="form-label">ID Proof (Aadhar / PAN)</label>
                <input type="file" className="form-control" />
              </div>

              {/* ADMIN TYPE */}
              <div className="col-md-6">
                <label className="form-label">Admin Type</label>
                <select
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Single Center</option>
                  <option>Multi Center</option>
                </select>
              </div>

              {/* CENTER SELECT WITH SEARCH */}
              <div className="col-md-6">
                <label className="form-label">Assign Centers</label>

                {/* 🔍 Search Input */}
                <input
                  className="form-control mb-2"
                  placeholder="Search center..."
                  value={searchCenter}
                  onChange={(e) => setSearchCenter(e.target.value)}
                />

                {/* Filtered Centers List */}
                <div className="border rounded p-2" style={{ maxHeight: 150, overflowY: "auto" }}>
                  {filteredCenters.length === 0 ? (
                    <p className="text-muted text-center">No center found</p>
                  ) : (
                    filteredCenters.map((center, index) => (
                      <div key={index} className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selectedCenters.includes(center)}
                          onChange={() => toggleCenter(center)}
                        />
                        <label className="form-check-label">{center}</label>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* FOOTER */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onHide}>Cancel</button>
            <button className="btn btn-primary">Save Admin</button>
          </div>

        </div>
      </div>
    </div>
  );
}
