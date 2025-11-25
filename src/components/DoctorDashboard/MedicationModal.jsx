import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function MedicationModal({ show, onClose, onSave, patient }) {
  const [data, setData] = useState({
    medicine: "",
    dosage: "",
    frequency: "",
    duration: "",
    status: "Active",
    doctor: "",
    prescription: "",
    note: "",
    prescriptionDate: "",   // ⭐ NEW FIELD ADDED
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onSave(patient.id, data);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Medication for {patient.name}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>

          {/* Prescription Date */}
          <Form.Group className="mb-2">
            <Form.Label>Prescription Date</Form.Label>
            <Form.Control
              type="date"
              name="prescriptionDate"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Medicine Name */}
          <Form.Group className="mb-2">
            <Form.Label>Tablet / Medicine Name</Form.Label>
            <Form.Control
              name="medicine"
              placeholder="e.g., Paracetamol"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Dosage */}
          <Form.Group className="mb-2">
            <Form.Label>Dosage (mg/ml)</Form.Label>
            <Form.Control
              name="dosage"
              placeholder="e.g., 500mg"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Frequency */}
          <Form.Group className="mb-2">
            <Form.Label>Frequency (per day)</Form.Label>
            <Form.Control
              name="frequency"
              placeholder="e.g., 1-0-1 or 1-1-1"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Duration */}
          <Form.Group className="mb-2">
            <Form.Label>Duration (days)</Form.Label>
            <Form.Control
              name="duration"
              placeholder="e.g., 5 days"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Status */}
          {/* <Form.Group className="mb-2">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              onChange={handleChange}
              defaultValue="Active"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </Form.Group> */}

          {/* Doctor Name */}
          {/* <Form.Group className="mb-2">
            <Form.Label>Doctor Name</Form.Label>
            <Form.Control
              name="doctor"
              placeholder="e.g., Dr. Rohit Sharma"
              onChange={handleChange}
            />
          </Form.Group> */}

          {/* Prescription Details */}
          {/* <Form.Group className="mb-2">
            <Form.Label>Prescription Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="prescription"
              placeholder="Enter prescription details..."
              onChange={handleChange}
            />
          </Form.Group> */}

          {/* Notes */}
          <Form.Group className="mb-2">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="note"
              placeholder="Additional notes..."
              onChange={handleChange}
            />
          </Form.Group>

        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>

        <Button variant="warning" onClick={handleSave}>
          Save Medication
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
