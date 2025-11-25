import React, { useState } from "react";

export default function AddStaffModal({ show, onClose, onSave }) {
  const centers = [
    "City Hospital",
    "Heart Center",
    "Ortho Center",
    "Dental Clinic",
  ];

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    alternatePhone: "",
    gender: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    role: "",
    experience: "",
    qualification: "",
    joiningDate: "",
    emergencyContact: "",
    idProofType: "",
    idProofNumber: "",
    centers: [],
  });

  if (!show) return null;

  // handle normal input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle multiple centers
  const handleCenterSelect = (e) => {
    const options = Array.from(e.target.options);
    const selected = options
      .filter((opt) => opt.selected)
      .map((opt) => opt.value);

    setFormData({ ...formData, centers: selected });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullData = {
      ...formData,
      name: formData.firstName + " " + formData.lastName,
    };

    onSave(fullData);
    onClose();
  };

  return (
    <div
      className="modal fade show"
      style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-scrollable">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title fw-bold">Add Staff</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <form className="row g-3">

              {/* First Name */}
              <div className="col-md-6">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              {/* Last Name */}
              <div className="col-md-6">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>

              {/* Username */}
              <div className="col-md-6">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* Password */}
              <div className="col-md-6">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              {/* Phone */}
              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Alternate Phone */}
              <div className="col-md-6">
                <label className="form-label">Alternate Phone</label>
                <input
                  type="text"
                  className="form-control"
                  name="alternatePhone"
                  value={formData.alternatePhone}
                  onChange={handleChange}
                />
              </div>

              {/* Gender */}
              <div className="col-md-6">
                <label className="form-label">Gender</label>
                <select
                  className="form-select"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              {/* DOB */}
              <div className="col-md-6">
                <label className="form-label">DOB</label>
                <input
                  type="date"
                  className="form-control"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>

              {/* Address */}
              <div className="col-12">
                <label className="form-label">Full Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* City */}
              <div className="col-md-4">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              {/* State */}
              <div className="col-md-4">
                <label className="form-label">State</label>
                <input
                  type="text"
                  className="form-control"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              {/* Pincode */}
              <div className="col-md-4">
                <label className="form-label">Pincode</label>
                <input
                  type="text"
                  className="form-control"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>

              {/* Role */}
              <div className="col-md-6">
                <label className="form-label">Staff Role</label>
                <select
                  className="form-select"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="">Select Role</option>
                  <option>Receptionist</option>
                  <option>Nurse</option>
                  <option>Helper</option>
                  <option>Billing Staff</option>
                  <option>Technician</option>
                </select>
              </div>

              {/* Experience */}
              <div className="col-md-6">
                <label className="form-label">Experience (Years)</label>
                <input
                  type="number"
                  className="form-control"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                />
              </div>

              {/* Qualification */}
              <div className="col-md-6">
                <label className="form-label">Qualification</label>
                <input
                  type="text"
                  className="form-control"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                />
              </div>

              {/* Joining Date */}
              <div className="col-md-6">
                <label className="form-label">Joining Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                />
              </div>

              {/* Emergency Contact */}
              <div className="col-md-6">
                <label className="form-label">Emergency Contact</label>
                <input
                  type="text"
                  className="form-control"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                />
              </div>

              {/* ID Proof Type */}
              <div className="col-md-6">
                <label className="form-label">ID Proof Type</label>
                <select
                  className="form-select"
                  name="idProofType"
                  value={formData.idProofType}
                  onChange={handleChange}
                >
                  <option value="">Select ID Proof</option>
                  <option>Aadhar</option>
                  <option>PAN</option>
                  <option>Driving License</option>
                  <option>Voter ID</option>
                </select>
              </div>

              {/* ID Proof Number */}
              <div className="col-md-6">
                <label className="form-label">ID Proof Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="idProofNumber"
                  value={formData.idProofNumber}
                  onChange={handleChange}
                />
              </div>

              {/* MULTIPLE CENTER SELECTION */}
              <div className="col-md-12">
                <label className="form-label">Assign Centers</label>
                <select
                  multiple
                  className="form-select"
                  onChange={handleCenterSelect}
                >
                  {centers.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <small className="text-muted">* Hold CTRL to select multiple</small>
              </div>
            </form>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn btn-success" onClick={handleSubmit}>
              Save Staff
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
