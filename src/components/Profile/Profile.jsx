import React, { useState } from "react";
import { Card, Row, Col, Badge, Modal, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function PatientBasicProfile() {
  const [patient, setPatient] = useState({
    id: "PT001245",
    name: "Rahul Verma",
    age: 45,
    gender: "Male",
    dob: "1980-05-15",
    phone: "9000011111",
    email: "rahul.verma@example.com",
    address: "MG Road, Indore, MP",
    bloodGroup: "B+",
    aadhaar: "1234 5678 9123",
    medicalId: "MH-IND-556677",
    emergencyContact: "Rohit Verma (Brother) - 9123456700",
    status: "Active",
    profilePic: "https://via.placeholder.com/150",
  });

  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState(patient);

  // Handle Image Upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgURL = URL.createObjectURL(file);
      setEditData({ ...editData, profilePic: imgURL });
    }
  };

  // Save Updated Profile
  const handleSave = () => {
    setPatient(editData);
    setShow(false);
  };

  return (
    <div className="p-4">
      <h2 className="fw-bold mb-4 text-center">Patient Basic Profile</h2>

      <Card className="p-4 shadow-lg rounded-3">
        <Row>
          {/* LEFT PROFILE PIC + BASIC INFO */}
          <Col md={4} className="text-center border-end">
            <img
              src={patient.profilePic}
              alt="Profile"
              className="rounded-circle mb-3"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />

            <h4 className="fw-bold">{patient.name}</h4>
            <p className="text-muted">Patient ID: {patient.id}</p>

            <Badge bg="success" className="px-3 py-2 mb-3">
              {patient.status}
            </Badge>

            <div>
              <Button variant="primary" onClick={() => setShow(true)}>
                Edit Profile
              </Button>
            </div>
          </Col>

          {/* RIGHT DETAILS */}
          <Col md={8}>
            <Row className="mt-3">
              <Col md={6}>
                <h5 className="fw-bold">Personal Details</h5>
                <p><strong>Name:</strong> {patient.name}</p>
                <p><strong>Age:</strong> {patient.age}</p>
                <p><strong>Date of Birth:</strong> {patient.dob}</p>
                <p><strong>Gender:</strong> {patient.gender}</p>
                <p><strong>Blood Group:</strong> {patient.bloodGroup}</p>
              </Col>

              <Col md={6}>
                <h5 className="fw-bold">Contact Details</h5>
                <p><strong>Phone:</strong> {patient.phone}</p>
                <p><strong>Email:</strong> {patient.email}</p>
                <p><strong>Address:</strong> {patient.address}</p>
              </Col>
            </Row>

            <hr />

            <Row>
              <Col md={6}>
                <h5 className="fw-bold">Identity Details</h5>
                <p><strong>Aadhaar:</strong> {patient.aadhaar}</p>
                <p><strong>Medical ID:</strong> {patient.medicalId}</p>
              </Col>

              <Col md={6}>
                <h5 className="fw-bold">Emergency Contact</h5>
                <p>{patient.emergencyContact}</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      {/* EDIT PROFILE MODAL */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Patient Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            {/* IMAGE UPLOAD */}
            <Form.Group className="mb-3 text-center">
              <img
                src={editData.profilePic}
                alt="Preview"
                className="rounded-circle mb-3"
                style={{ width: "120px", height: "120px", objectFit: "cover" }}
              />
              <Form.Control type="file" accept="image/*" onChange={handleImage} />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Age</Form.Label>
                  <Form.Control
                    type="number"
                    value={editData.age}
                    onChange={(e) =>
                      setEditData({ ...editData, age: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date of Birth</Form.Label>
                  <Form.Control
                    type="date"
                    value={editData.dob}
                    onChange={(e) =>
                      setEditData({ ...editData, dob: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>
                  <Form.Select
                    value={editData.gender}
                    onChange={(e) =>
                      setEditData({ ...editData, gender: e.target.value })
                    }
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                value={editData.phone}
                onChange={(e) =>
                  setEditData({ ...editData, phone: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                value={editData.address}
                onChange={(e) =>
                  setEditData({ ...editData, address: e.target.value })
                }
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Blood Group</Form.Label>
                  <Form.Control
                    value={editData.bloodGroup}
                    onChange={(e) =>
                      setEditData({ ...editData, bloodGroup: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Aadhaar</Form.Label>
                  <Form.Control
                    value={editData.aadhaar}
                    onChange={(e) =>
                      setEditData({ ...editData, aadhaar: e.target.value })
                    }
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Medical ID</Form.Label>
              <Form.Control
                value={editData.medicalId}
                onChange={(e) =>
                  setEditData({ ...editData, medicalId: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Emergency Contact</Form.Label>
              <Form.Control
                value={editData.emergencyContact}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    emergencyContact: e.target.value,
                  })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
