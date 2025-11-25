import React from "react";
import { Card } from "react-bootstrap";
import "./VitalsCard.css";

export default function VitalsCard({ vitals }) {
  // Default structure if vitals are missing
  const displayVitals = [
    {
      label: "Blood Pressure",
      value: vitals?.bp || "--",
      color: "#e3f2fd",
    },
    {
      label: "Pulse",
      value: vitals?.pulse || "100",
      color: "#e8f5e9",
    },
    {
      label: "Temperature",
      value: vitals?.temperature || "--",
      color: "#fff3e0",
    },
    {
      label: "SpO2",
      value: vitals?.spo2 || "--",
      color: "#fce4ec",
    },
    {
      label: "Sugar",
      value: vitals?.sugar || "--",
      color: "#f3e5f5",
    },
     {
      label: "Notes",
      value: vitals?.notes || "--",
      color: "#c0abc4ff",
    },
  ];

  return (
    <div className="p-4 shadow-sm mb-3">
      <Card.Body>
        <h5 className="fw-bold mb-3">Vitals</h5>

        <div className="row">
          {displayVitals.map((item, index) => (
            <div className="col-6 mb-3" key={index}>
              <div className="vital-box" style={{ background: item.color }}>
                <p className="text-muted mb-1">{item.label}</p>
                <h5 className="mb-0">{item.value}</h5>
              </div>
            </div>
          ))}
        </div>

        {/* Doctor Notes */}
        {vitals?.notes && (
          <div className="mt-3 p-3 rounded" style={{ background: "#f9f9f9" }}>
            <h6 className="fw-bold mb-1">Doctor Notes</h6>
            <p className="mb-0">{vitals.notes}</p>
          </div>
        )}
      </Card.Body>
    </div>
  );
}
