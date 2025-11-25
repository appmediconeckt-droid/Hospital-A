import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button, Form, Card } from "react-bootstrap";

export default function AddCenterPage() {
  const [show, setShow] = useState(false);

  // Center form
  const [form, setForm] = useState({
    centerName: "",
    location: "",
    state: "",
    pincode: "",
    centerContact: "",
  });

  const [centers, setCenters] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.centerName || !form.location || !form.state || !form.pincode || !form.centerContact) {
      alert("Please fill all center fields");
      return;
    }

    setCenters([...centers, { ...form }]);

    setForm({
      centerName: "",
      location: "",
      state: "",
      pincode: "",
      centerContact: "",
    });

    setShow(false);
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Centers</h2>
        <Button variant="primary" onClick={() => setShow(true)}>
          + Add Center
        </Button>
      </div>

      {/* Cards Section */}
      <div className="row mt-4">
        {centers.length === 0 ? (
          <h5 className="text-center mt-3">No Centers Added</h5>
        ) : (
          centers.map((c, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <Card className="shadow-sm border-primary">
                <Card.Body>
                  <Card.Title className="fw-bold text-primary">
                    {c.centerName}
                  </Card.Title>

                  <p><strong>Location:</strong> {c.location}</p>
                  <p><strong>State:</strong> {c.state}</p>
                  <p><strong>Pincode:</strong> {c.pincode}</p>
                  <p><strong>Center Contact:</strong> {c.centerContact}</p>
                </Card.Body>
              </Card>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      <Modal show={show} onHide={() => setShow(false)} backdrop="static" centered>
        <Modal.Header closeButton>
          <Modal.Title>Add New Center</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit}>

            <h5>Center Information</h5>

            <Form.Group className="mb-3">
              <Form.Label>Center Name</Form.Label>
              <Form.Control
                type="text"
                name="centerName"
                value={form.centerName}
                onChange={handleChange}
                placeholder="Enter center name"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter location"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>State</Form.Label>
              <Form.Control
                type="text"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Pincode</Form.Label>
              <Form.Control
                type="number"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Center Contact No.</Form.Label>
              <Form.Control
                type="number"
                name="centerContact"
                value={form.centerContact}
                onChange={handleChange}
                placeholder="Enter center contact"
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Save Center
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
