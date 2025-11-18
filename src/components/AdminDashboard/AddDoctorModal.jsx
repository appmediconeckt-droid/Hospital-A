import React, { useState } from "react";

export default function AddDoctorModal({ show, onClose }) {
  const [doctorType, setDoctorType] = useState("");
  const [centers, setCenters] = useState([{ centerName: "", centerLocation: "" }]);

  const addCenterRow = () => {
    setCenters([...centers, { centerName: "", centerLocation: "" }]);
  };

  const updateCenter = (index, field, value) => {
    const updated = [...centers];
    updated[index][field] = value;
    setCenters(updated);
  };

  if (!show) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-scrollable">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title fw-bold">Add New Doctor</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          {/* Body */}
          <div className="modal-body">
            {/* Doctor Type */}
            <div className="mb-3">
              <label className="form-label fw-bold">Doctor Type</label>
              <select
                className="form-select"
                onChange={(e) => setDoctorType(e.target.value)}
              >
                <option value="">-- Select Doctor Type --</option>
                <option value="single">Single Center Doctor</option>
                <option value="multi">Multi-Center Doctor</option>
              </select>
            </div>

            {/* Login Info */}
            <div className="card p-3 shadow-sm mb-3">
              <h6 className="fw-bold">Login Information</h6>

              <div className="row mt-2">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Login Email</label>
                  <input type="email" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" />
                </div>
              </div>
            </div>

            {/* Personal Info */}
            <div className="card p-3 shadow-sm mb-3">
              <h6 className="fw-bold">Doctor Personal Details</h6>

              <div className="row mt-2">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Doctor Name</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Mobile</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Gender</label>
                  <select className="form-select">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">DOB</label>
                  <input type="date" className="form-control" />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Highest Qualification</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">Experience</label>
                  <input type="number" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Speciality</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Consultation Fees</label>
                  <input type="number" className="form-control" />
                </div>

                <div className="col-md-12 mb-3">
                  <label className="form-label">Address</label>
                  <textarea className="form-control"></textarea>
                </div>

                <div className="col-md-12 mb-3">
                  <label className="form-label">Profile Photo</label>
                  <input type="file" className="form-control" />
                </div>
              </div>
            </div>

            {/* SINGLE CENTER */}
            {doctorType === "single" && (
              <div className="card p-3 shadow-sm mb-3">
                <h6 className="fw-bold">Single Center Details</h6>

                <div className="row mt-2">
                  <div className="col-md-6 mb-3">
                    <label>Center Name</label>
                    <input type="text" className="form-control" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Location</label>
                    <input type="text" className="form-control" />
                  </div>
                </div>
              </div>
            )}

            {/* MULTI CENTER */}
            {doctorType === "multi" && (
              <div className="card p-3 shadow-sm mb-3">
                <h6 className="fw-bold">Multi Center Details</h6>

                {centers.map((c, i) => (
                  <div className="row mt-3" key={i}>
                    <div className="col-md-5 mb-3">
                      <label>Center Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={c.centerName}
                        onChange={(e) => updateCenter(i, "centerName", e.target.value)}
                      />
                    </div>

                    <div className="col-md-5 mb-3">
                      <label>Location</label>
                      <input
                        type="text"
                        className="form-control"
                        value={c.centerLocation}
                        onChange={(e) => updateCenter(i, "centerLocation", e.target.value)}
                      />
                    </div>
                  </div>
                ))}

                <button className="btn btn-primary" onClick={addCenterRow}>
                  + Add Center
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn btn-success">Save Doctor</button>
          </div>
        </div>
      </div>
    </div>
  );
}
