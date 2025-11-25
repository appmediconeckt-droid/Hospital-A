import React, { useState } from "react";
import VitalsModal from "./VitalsModal";
import MedicationModal from "./MedicationModal";

export default function PatientDetails({ patient, onComplete, onVitalsSave, onMedicationSave }) {
  const [showVitals, setShowVitals] = useState(false);
  const [showMedication, setShowMedication] = useState(false);

  if (!patient) {
    return (
      <div className="card p-3 shadow-sm">
        <p className="text-muted">Select a patient to view details</p>
      </div>
    );
  }

  return (
    <div className="card p-3 shadow-sm">
      <h4 className="fw-bold">{patient.name}</h4>

      <p><b>Age:</b> {patient.age}</p>
      <p><b>Problem:</b> {patient.problem}</p>
      <p><b>History:</b> {patient.history}</p>

      <hr />

      {/* ACTION BUTTONS */}
      <div className="d-flex gap-2 mt-3">
        <button
          className="btn btn-success"
          onClick={() => onComplete(patient.id)}
        >
          ✔ Mark Treatment Complete
        </button>

        <button
          className="btn btn-primary"
          onClick={() => setShowVitals(true)}
        >
          📝 Add Vitals
        </button>

        <button
          className="btn btn-warning"
          onClick={() => setShowMedication(true)}
        >
          💊 Add Medication
        </button>
      </div>

      {/* MODALS */}
      <VitalsModal
        show={showVitals}
        onClose={() => setShowVitals(false)}
        onSave={onVitalsSave}
        patient={patient}
      />

      <MedicationModal
        show={showMedication}
        onClose={() => setShowMedication(false)}
        onSave={onMedicationSave}
        patient={patient}
      />
    </div>
  );
}
