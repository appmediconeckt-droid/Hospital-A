import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
    age: "",
    dob: "",
    blood: "",
    address: "",
    medicalConditions: [],
    allergies: "",
    medications: "",
    emergencyName: "",
    emergencyPhone: "",
  });

  const conditionsList = [
    "Diabetes",
    "Hypertension",
    "Heart Disease",
    "Asthma",
    "Arthritis",
    "Thyroid",
    "Kidney Disease",
    "Cancer",
    "Depression",
    "Anxiety",
  ];

  const toggleCondition = (item) => {
    setFormData((prev) => ({
      ...prev,
      medicalConditions: prev.medicalConditions.includes(item)
        ? prev.medicalConditions.filter((v) => v !== item)
        : [...prev.medicalConditions, item],
    }));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="d-flex justify-content-center align-items-center m-5">
      {/* -------- CENTERED COLUMN -------- */}
      <div className="text-center" style={{ width: "400px" }}>
        {/* Logo */}
        <img
          src="/logo192.png"
          alt="logo"
          style={{ width: "80px", height: "80px" }}
          className="mb-2"
        />

        {/* Title */}
        <h1 className="fw-bold mb-1" style={{ color: "#2d6cdf" }}>
          Mediconeckt
        </h1>

        <p className="text-muted fs-5 mb-1">Inspire. Engage. Connect Online.</p>

        <div className="text-success fw-semibold mb-3">
          <i className="bi bi-shield-check"></i> Protected with 2FA
        </div>

        {/* -------- FORM -------- */}
        <div className="bg-white p-4 rounded shadow" style={{ width: "100%" }}>
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h4 className="mb-4 fw-bold text-center">Personal Information</h4>

              <input
                className="form-control mb-3"
                placeholder="Full Name *"
                name="fullname"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                placeholder="Email *"
                name="email"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                placeholder="Phone *"
                name="phone"
                onChange={handleChange}
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password *"
                name="password"
                onChange={handleChange}
              />

              <div className="d-flex gap-3">
                <select
                  className="form-control mb-3"
                  name="gender"
                  onChange={handleChange}
                >
                  <option value="">Gender *</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

                <input
                  className="form-control mb-3"
                  placeholder="Age *"
                  name="age"
                  onChange={handleChange}
                />
              </div>

              <input
                type="date"
                className="form-control mb-3"
                name="dob"
                onChange={handleChange}
              />

              <select
                className="form-control mb-3"
                name="blood"
                onChange={handleChange}
              >
                <option>Blood Group</option>
                <option>A+</option> <option>A-</option>
                <option>B+</option> <option>B-</option>
                <option>O+</option> <option>O-</option>
                <option>AB+</option> <option>AB-</option>
              </select>

              <textarea
                className="form-control mb-3"
                placeholder="Address"
                rows="2"
                name="address"
                onChange={handleChange}
              />

              <button
                className="btn text-white w-100"
                style={{ background: "#9b21ff" }}
                onClick={() => setStep(2)}
              >
                Continue
              </button>

              <div className="text-center mt-3">
                Already have an account?{" "}
                <Link to="/" className="text-decoration-none">
                  Login
                </Link>
              </div>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h4 className="mb-3 fw-bold text-center">Medical History</h4>

              <p className="fw-semibold mb-2">Medical Conditions:</p>

              <div className="d-flex flex-wrap gap-2 mb-3">
                {conditionsList.map((c, i) => (
                  <button
                    key={i}
                    className={`btn ${
                      formData.medicalConditions.includes(c)
                        ? "btn-primary"
                        : "btn-outline-secondary"
                    }`}
                    style={{ width: "48%" }}
                    onClick={() => toggleCondition(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <input
                className="form-control mb-3"
                placeholder="Known Allergies"
                name="allergies"
                onChange={handleChange}
              />

              <textarea
                className="form-control mb-3"
                placeholder="Current Medications"
                rows="2"
                name="medications"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                placeholder="Emergency Contact Name *"
                name="emergencyName"
                onChange={handleChange}
              />

              <input
                className="form-control mb-4"
                placeholder="Emergency Contact Phone *"
                name="emergencyPhone"
                onChange={handleChange}
              />

              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-light px-4"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>

                <Link
                  to="#"
                  className="btn text-white px-4"
                  style={{
                    background: "linear-gradient(to right, #0bb19d, #1a56db)",
                  }}
                >
                  Submit
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
