import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function VitalsModal({ show, onClose, onSave, patient }) {
  const [vitals, setVitals] = useState({
    bp: "",
    pulse: "",
    temperature: "",
    spo2: "",
    sugar: "",
    notes: "",
  });

  const handleChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onSave(patient.id, vitals);
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Vitals for {patient.name}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* Blood Pressure */}
          <Form.Group className="mb-2">
            <Form.Label>Blood Pressure (BP)</Form.Label>
            <Form.Control
              name="bp"
              placeholder="120/80"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Pulse */}
          <Form.Group className="mb-2">
            <Form.Label>Pulse</Form.Label>
            <Form.Control
              name="pulse"
              placeholder="72"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Temperature */}
          <Form.Group className="mb-2">
            <Form.Label>Temperature (°C)</Form.Label>
            <Form.Control
              name="temperature"
              placeholder="98.6"
              onChange={handleChange}
            />
          </Form.Group>

          {/* SPO2 */}
          <Form.Group className="mb-2">
            <Form.Label>SPO2 (%)</Form.Label>
            <Form.Control
              name="spo2"
              placeholder="96"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Sugar */}
          <Form.Group className="mb-2">
            <Form.Label>Sugar (mg/dL)</Form.Label>
            <Form.Control
              name="sugar"
              placeholder="110"
              onChange={handleChange}
            />
          </Form.Group>

          {/* Notes */}
          <Form.Group className="mb-2">
            <Form.Label>Doctor Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="notes"
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
