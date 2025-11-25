import React, { useState } from "react";
import { Table, Dropdown, Button, ButtonGroup, Form } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function PatientRequests() {
  const initialPatients = [
    { id: 1, name: "Rahul Sharma", contact: "9876543210", problem: "Fever", center: "City Hospital", slotDate: "2025-11-21", slotTime: "10:00 AM", staff: "", room: "", bed: "", status: "Pending" },
    { id: 2, name: "Anita Verma", contact: "9123456789", problem: "Headache", center: "Heart Center", slotDate: "2025-11-21", slotTime: "11:00 AM", staff: "", room: "", bed: "", status: "Pending" },
    { id: 3, name: "Suresh Kumar", contact: "9988776655", problem: "Back Pain", center: "City Hospital", slotDate: "2025-11-22", slotTime: "09:00 AM", staff: "", room: "", bed: "", status: "Pending" },
  ];

  const staffList = ["Dr. A", "Dr. B", "Nurse C", "Nurse D"];
  const roomList = ["Room-101", "Room-102", "Room-201", "Room-202"];
  const bedList = ["Bed-1", "Bed-2", "Bed-3", "Bed-4"];

  const centers = ["All Centers", "City Hospital", "Heart Center", "Ortho Center"];

  const [patients, setPatients] = useState(initialPatients);
  const [searchText, setSearchText] = useState("");
  const [selectedCenter, setSelectedCenter] = useState("All Centers");

  const handleAssignStaff = (patientId, staffName) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, staff: staffName } : p));
  };

  const handleAssignRoom = (patientId, room) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, room } : p));
  };

  const handleAssignBed = (patientId, bed) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, bed } : p));
  };

  const handleStatusChange = (patientId, newStatus) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, status: newStatus } : p));
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchText.toLowerCase()) 
                       || patient.contact.includes(searchText);
    const matchesCenter = selectedCenter === "All Centers" || patient.center === selectedCenter;
    return matchesSearch && matchesCenter;
  });

  return (
    <div className="p-4 mt-4">
      <h3>Patient Requests</h3>

      <div className="d-flex mb-3 gap-3">
        <Form.Control
          type="text"
          placeholder="Search by name or contact"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <Form.Select 
          value={selectedCenter} 
          onChange={(e) => setSelectedCenter(e.target.value)}
          style={{ width: "200px" }}
        >
          {centers.map(center => (
            <option key={center} value={center}>{center}</option>
          ))}
        </Form.Select>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Contact No.</th>
            <th>Problem</th>
            <th>Center</th>
            <th>Slot Date</th>
            <th>Slot Time</th>
            <th>Assign Staff</th>
            <th>Room</th>
            <th>Bed</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredPatients.map(patient => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.contact}</td>
              <td>{patient.problem}</td>
              <td>{patient.center}</td>
              <td>{patient.slotDate}</td>
              <td>{patient.slotTime}</td>

              {/* Assign Staff */}
              <td>
                <Dropdown as={ButtonGroup}>
                  <Button variant={patient.staff ? "success" : "secondary"}>
                    {patient.staff || "Staff"}
                  </Button>
                  <Dropdown.Toggle split variant="secondary" />
                  <Dropdown.Menu>
                    {staffList.map(staff => (
                      <Dropdown.Item key={staff} onClick={() => handleAssignStaff(patient.id, staff)}>
                        {staff}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </td>

              {/* Assign Room */}
              <td>
                <Dropdown as={ButtonGroup}>
                  <Button variant={patient.room ? "info" : "secondary"}>
                    {patient.room || "Room"}
                  </Button>
                  <Dropdown.Toggle split variant="secondary" />
                  <Dropdown.Menu>
                    {roomList.map(room => (
                      <Dropdown.Item key={room} onClick={() => handleAssignRoom(patient.id, room)}>
                        {room}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </td>

              {/* Assign Bed */}
              <td>
                <Dropdown as={ButtonGroup}>
                  <Button variant={patient.bed ? "warning" : "secondary"}>
                    {patient.bed || "Bed"}
                  </Button>
                  <Dropdown.Toggle split variant="secondary" />
                  <Dropdown.Menu>
                    {bedList.map(bed => (
                      <Dropdown.Item key={bed} onClick={() => handleAssignBed(patient.id, bed)}>
                        {bed}
                      </Dropdown.Item>
                    ))}
                  </Dropdown.Menu>
                </Dropdown>
              </td>

              {/* Status */}
              <td>
                <div className="d-flex align-items-center">
                  <Button 
                    variant="success" 
                    size="sm" 
                    className="me-2" 
                    onClick={() => handleStatusChange(patient.id, "Accepted")}
                    disabled={patient.status === "Accepted"}
                  >
                    Accept
                  </Button>

                  <Button 
                    variant="danger" 
                    size="sm" 
                    onClick={() => handleStatusChange(patient.id, "Cancelled")}
                    disabled={patient.status === "Cancelled"}
                  >
                    Cancel
                  </Button>

                  <span className="ms-2">{patient.status}</span>
                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </Table>
    </div>
  );
}
