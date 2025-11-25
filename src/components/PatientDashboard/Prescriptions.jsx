import React, { useState } from "react";
import { Card, ListGroup, Badge, Button, Modal } from "react-bootstrap";

export default function Prescriptions() {
  const medications = [
    { id: 1, name: "Paracetamol", dosage: "500mg", frequency: "Twice a day", duration: "5 days", status: "Ongoing", doctor: "Dr. Mehta", date: "2025-11-10", notes: "Take after meals" },
    { id: 2, name: "Amoxicillin", dosage: "250mg", frequency: "Three times a day", duration: "7 days", status: "Completed", doctor: "Dr. Singh", date: "2025-10-28", notes: "Finish full course" },
  ];

  const [selectedMed, setSelectedMed] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case "Ongoing": return "success";
      case "Completed": return "secondary";
      case "Missed": return "danger";
      default: return "primary";
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">My Medications</h3>
      <div className="row">
        {medications.map((med) => (
          <div key={med.id} className="col-md-4 mb-3">
            <Card border="primary" className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{med.name}</Card.Title>
                <ListGroup variant="flush">
                  <ListGroup.Item><strong>Dosage:</strong> {med.dosage}</ListGroup.Item>
                  <ListGroup.Item><strong>Frequency:</strong> {med.frequency}</ListGroup.Item>
                  <ListGroup.Item><strong>Duration:</strong> {med.duration}</ListGroup.Item>
                  <ListGroup.Item>
                    <strong>Status:</strong> <Badge bg={getStatusColor(med.status)}>{med.status}</Badge>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
              <Card.Footer className="text-center">
                <Button variant="outline-primary" size="sm" onClick={() => setSelectedMed(med)}>Details</Button>
              </Card.Footer>
            </Card>
          </div>
        ))}
      </div>

      {/* Modal for Details */}
      <Modal show={selectedMed !== null} onHide={() => setSelectedMed(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Prescription Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedMed && (
            <div>
              <p><strong>Name:</strong> {selectedMed.name}</p>
              <p><strong>Dosage:</strong> {selectedMed.dosage}</p>
              <p><strong>Frequency:</strong> {selectedMed.frequency}</p>
              <p><strong>Duration:</strong> {selectedMed.duration}</p>
              <p><strong>Status:</strong> <Badge bg={getStatusColor(selectedMed.status)}>{selectedMed.status}</Badge></p>
              <p><strong>Doctor:</strong> {selectedMed.doctor}</p>
              <p><strong>Prescription Date:</strong> {selectedMed.date}</p>
              <p><strong>Notes:</strong> {selectedMed.notes}</p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedMed(null)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
