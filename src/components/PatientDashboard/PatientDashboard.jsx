import React from "react";

export default function PatientDashboard() {
  const patient = {
    name: "Rahul Sharma",
    age: 32,
    dob: "1993-05-14",
    gender: "Male",
    phone: "9876543210",
    email: "rahul.sharma@example.com",
    bloodGroup: "B+",
    emergency: "9123456789",
    address: "MG Road, Indore, MP",
    city: "Indore",
    id: "PAT-2025-001",
  };

  return (
    <div className="p-4 mt-4">
      <h3 className="mb-4 text-center fw-bold">Patient Dashboard</h3>

      <div className="row g-3">

        {/* Patient ID */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Patient ID</h6>
              <p className="fw-semibold mb-0">{patient.id}</p>
            </div>
          </div>
        </div>

        {/* Name */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Name</h6>
              <p className="fw-semibold mb-0">{patient.name}</p>
            </div>
          </div>
        </div>

        {/* Age */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Age</h6>
              <p className="fw-semibold mb-0">{patient.age}</p>
            </div>
          </div>
        </div>

        {/* DOB */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">DOB</h6>
              <p className="fw-semibold mb-0">{patient.dob}</p>
            </div>
          </div>
        </div>

        {/* Gender */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Gender</h6>
              <p className="fw-semibold mb-0">{patient.gender}</p>
            </div>
          </div>
        </div>

        {/* Phone */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Phone</h6>
              <p className="fw-semibold mb-0">{patient.phone}</p>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-danger">Emergency Contact</h6>
              <p className="fw-semibold mb-0">{patient.emergency}</p>
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Email</h6>
              <p className="fw-semibold mb-0">{patient.email}</p>
            </div>
          </div>
        </div>

        {/* Blood Group */}
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Blood Group</h6>
              <p className="fw-semibold mb-0">{patient.bloodGroup}</p>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">Address</h6>
              <p className="fw-semibold mb-0">{patient.address}</p>
            </div>
          </div>
        </div>

        {/* City */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h6 className="text-primary">City</h6>
              <p className="fw-semibold mb-0">{patient.city}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
