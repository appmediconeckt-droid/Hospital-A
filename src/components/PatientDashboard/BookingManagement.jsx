import React, { useState } from "react";
import { Table, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaComments } from "react-icons/fa";

export default function BookingTable() {
  // Sample bookings
  const initialBookings = [
    {
      id: 1,
      doctorName: "Dr. Sharma",
      centerName: "City Hospital",
      staff: { name: "Staff A", phone: "9876543210" },
      startTime: "10:00 AM",
      endTime: "10:30 AM",
      status: "Booked"
    },
    {
      id: 2,
      doctorName: "Dr. Kapoor",
      centerName: "Heart Center",
      staff: { name: "Staff B", phone: "9123456780" },
      startTime: "11:00 AM",
      endTime: "11:30 AM",
      status: "Booked"
    },
    {
      id: 3,
      doctorName: "Dr. Mehta",
      centerName: "Ortho Center",
      staff: { name: "Staff C", phone: "9988776655" },
      startTime: "12:00 PM",
      endTime: "12:30 PM",
      status: "Booked"
    }
  ];

  const [bookings] = useState(initialBookings);

  return (
    <div className="container mt-4">
      <h3>Bookings</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Doctor Name</th>
            <th>Center Name</th>
            <th>Staff Name</th>
            <th>Staff Phone</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Chat</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.doctorName}</td>
              <td>{b.centerName}</td>
              <td>{b.staff.name}</td>
              <td>{b.staff.phone}</td>
              <td>{b.startTime}</td>
              <td>{b.endTime}</td>
              <td>
                <Button variant="success">
                  <FaComments />
                </Button>
              </td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
