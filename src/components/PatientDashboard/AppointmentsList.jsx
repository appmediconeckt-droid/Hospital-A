import React, { useState, useRef, useEffect } from "react";
import { Card, Button, Row, Col, Table, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Appointments() {
  // --------------------- DOCTOR DATA ---------------------
  const doctorsData = [
    {
    id: 1,
    name: "Dr. Arjun Mehta",
    centers: ["Heart Center"],
    fees: 500,
    availableDays: ["2025-11-26", "2025-11-27", "2025-11-29"],
    timeSlots: ["10:00 AM", "10:30 AM", "11:00 AM"],
  },
  {
    id: 2,
    name: "Dr. Kavita Sharma",
    centers: ["City Hospital"],
    fees: 600,
    availableDays: ["2025-11-22", "2025-11-24"],
    timeSlots: ["9:00 AM", "9:30 AM", "10:00 AM"],
  },
  {
    id: 3,
    name: "Dr. Rohan Singh",
    centers: ["Ortho Center", "City Hospital"],
    fees: 700,
    availableDays: ["2025-11-25", "2025-11-28"],
    timeSlots: ["2:00 PM", "2:30 PM", "3:00 PM"],
  },
  {
    id: 4,
    name: "Dr. Sneha Rao",
    centers: ["Heart Center"],
    fees: 550,
    availableDays: ["2025-11-23", "2025-11-27"],
    timeSlots: ["11:00 AM", "11:30 AM", "12:00 PM"],
  },
  {
    id: 5,
    name: "Dr. Manish Verma",
    centers: ["City Hospital"],
    fees: 480,
    availableDays: ["2025-11-25", "2025-11-26"],
    timeSlots: ["4:00 PM", "4:30 PM", "5:00 PM"],
  },
  {
    id: 6,
    name: "Dr. Priya Kapoor",
    centers: ["Ortho Center"],
    fees: 530,
    availableDays: ["2025-11-26", "2025-11-30"],
    timeSlots: ["10:00 AM", "11:00 AM", "12:00 PM"],
  },
  {
    id: 7,
    name: "Dr. Akash Yadav",
    centers: ["Heart Center"],
    fees: 700,
    availableDays: ["2025-12-01", "2025-12-03"],
    timeSlots: ["9:00 AM", "10:30 AM", "12:00 PM"],
  },
  {
    id: 8,
    name: "Dr. Hema Gupta",
    centers: ["City Hospital"],
    fees: 660,
    availableDays: ["2025-11-28", "2025-11-29"],
    timeSlots: ["8:00 AM", "8:30 AM", "9:00 AM"],
  },
  {
    id: 9,
    name: "Dr. Varun Jain",
    centers: ["Ortho Center"],
    fees: 750,
    availableDays: ["2025-11-26", "2025-12-02"],
    timeSlots: ["1:00 PM", "1:30 PM", "2:00 PM"],
  },
  {
    id: 10,
    name: "Dr. Sunita Mishra",
    centers: ["City Hospital"],
    fees: 500,
    availableDays: ["2025-11-27", "2025-11-28"],
    timeSlots: ["2:00 PM", "3:00 PM", "4:00 PM"],
  },
  {
    id: 11,
    name: "Dr. Imran Khan",
    centers: ["Heart Center"],
    fees: 680,
    availableDays: ["2025-11-20", "2025-11-23"],
    timeSlots: ["10:00 AM", "10:45 AM", "11:30 AM"],
  },
  {
    id: 12,
    name: "Dr. Nisha Patil",
    centers: ["City Hospital"],
    fees: 540,
    availableDays: ["2025-11-25", "2025-11-27"],
    timeSlots: ["1:00 PM", "2:00 PM", "3:00 PM"],
  },
  {
    id: 13,
    name: "Dr. Karan Desai",
    centers: ["Ortho Center"],
    fees: 700,
    availableDays: ["2025-11-26", "2025-12-01"],
    timeSlots: ["9:00 AM", "10:00 AM", "11:00 AM"],
  },
  {
    id: 14,
    name: "Dr. Ritu Ahuja",
    centers: ["Heart Center"],
    fees: 620,
    availableDays: ["2025-11-22", "2025-11-24"],
    timeSlots: ["10:30 AM", "11:30 AM", "12:30 PM"],
  },
  {
    id: 15,
    name: "Dr. Jayant Kulkarni",
    centers: ["City Hospital"],
    fees: 580,
    availableDays: ["2025-11-29", "2025-12-02"],
    timeSlots: ["3:00 PM", "3:30 PM", "4:00 PM"],
  },
  {
    id: 16,
    name: "Dr. Roshni Shetty",
    centers: ["Ortho Center"],
    fees: 560,
    availableDays: ["2025-11-25", "2025-11-30"],
    timeSlots: ["9:00 AM", "10:00 AM", "11:00 AM"],
  },
  {
    id: 17,
    name: "Dr. Sameer Malhotra",
    centers: ["Heart Center"],
    fees: 720,
    availableDays: ["2025-12-03", "2025-12-05"],
    timeSlots: ["12:00 PM", "1:00 PM", "2:00 PM"],
  },
  {
    id: 18,
    name: "Dr. Rani Thakur",
    centers: ["City Hospital"],
    fees: 500,
    availableDays: ["2025-11-23", "2025-11-25"],
    timeSlots: ["10:00 AM", "11:00 AM", "12:00 PM"],
  },
  {
    id: 19,
    name: "Dr. Divyansh Sharma",
    centers: ["Ortho Center"],
    fees: 640,
    availableDays: ["2025-11-27", "2025-11-29"],
    timeSlots: ["1:30 PM", "2:00 PM", "2:30 PM"],
  },
  {
    id: 20,
    name: "Dr. Namrata Joshi",
    centers: ["Heart Center"],
    fees: 510,
    availableDays: ["2025-11-22", "2025-11-26"],
    timeSlots: ["8:00 AM", "8:45 AM", "9:30 AM"],
  },
    // (same your 20 doctors)
    // You can add 100 doctors also, pagination will work automatically
  ];

  // --------------------- STATES ---------------------
  const [appointments, setAppointments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedCenter, setSelectedCenter] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 6;

  const dateSectionRef = useRef(null);

  // -------------------- AUTO SCROLL TO DATE SECTION --------------------
  useEffect(() => {
    if (selectedDoctor && dateSectionRef.current) {
      setTimeout(() => {
        dateSectionRef.current.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [selectedDoctor]);

  // --------------------- PAGINATION LOGIC ---------------------
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;

  const currentDoctors = doctorsData.slice(
    indexOfFirstDoctor,
    indexOfLastDoctor
  );

  const totalPages = Math.ceil(doctorsData.length / doctorsPerPage);

  // -------------------- BOOK APPOINTMENT --------------------
  const handleBook = () => {
    if (!selectedDoctor || !selectedCenter || !selectedDate || !selectedTime)
      return;

    const conflict = appointments.find(
      (a) =>
        a.doctorId === selectedDoctor.id &&
        a.date === selectedDate &&
        a.time === selectedTime
    );

    if (conflict) {
      alert(
        `This time slot is already booked for ${selectedDoctor.name} on ${selectedDate}`
      );
      return;
    }

    setAppointments([
      ...appointments,
      {
        doctorId: selectedDoctor.id,
        center: selectedCenter,
        date: selectedDate,
        time: selectedTime,
        patient: "Current Patient",
        status: "Pending",
      },
    ]);

    alert(
      `Pending ${selectedDoctor.name} at ${selectedCenter} on ${selectedDate} at ${selectedTime}`
    );

    setSelectedDoctor(null);
    setSelectedCenter("");
    setSelectedDate("");
    setSelectedTime("");
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Book an Appointment</h3>

      {/* ----------------------- DOCTOR CARDS ----------------------- */}
      <Row className="mb-4">
        {currentDoctors.map((doctor) =>
          doctor.centers.map((center) => (
            <Col md={4} key={`${doctor.id}-${center}`} className="mb-3">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>{doctor.name}</Card.Title>
                  <Card.Text>
                    <strong>Center:</strong> {center}
                    <br />
                    <strong>Fees:</strong> ₹{doctor.fees}
                    <br />
                    <strong>Available Days:</strong>{" "}
                    {doctor.availableDays.join(", ")}
                  </Card.Text>
                  <Button
                    variant="primary"
                    onClick={() => {
                      setSelectedDoctor(doctor);
                      setSelectedCenter(center);
                    }}
                  >
                    Select Doctor
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* ----------------------- PAGINATION ----------------------- */}
      <div className="d-flex justify-content-center mb-4">
        <Button
          variant="secondary"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="mx-2"
        >
          Previous
        </Button>

        <h5 className="mx-3 mt-1">
          Page {currentPage} / {totalPages}
        </h5>

        <Button
          variant="secondary"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="mx-2"
        >
          Next
        </Button>
      </div>

      {/* ----------------------- SELECTED DOCTOR SECTION ----------------------- */}
      {selectedDoctor && (
        <div
          ref={dateSectionRef}
          className="mb-4 p-3 border rounded shadow-sm bg-white"
        >
          <h4>
            Selected Doctor:{" "}
            <span className="text-primary">{selectedDoctor.name}</span>
          </h4>

          <h5>Center: {selectedCenter}</h5>

          {/* DATE SELECTION */}
          <h5 className="mt-3">Select Date</h5>
          <div
            className="d-flex overflow-auto mb-3"
            style={{ whiteSpace: "nowrap" }}
          >
            {selectedDoctor.availableDays.map((date) => (
              <div
                key={date}
                className={`p-3 m-2 border rounded text-center ${
                  selectedDate === date ? "bg-primary text-white" : "bg-light"
                }`}
                style={{
                  minWidth: "120px",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setSelectedDate(date);
                  setSelectedTime("");
                }}
              >
                <strong>{date}</strong>
                <br />
                <Badge bg="success">Available</Badge>
              </div>
            ))}
          </div>

          {/* TIME SLOT SELECTION */}
          {selectedDate && (
            <>
              <h5>Select Time Slot</h5>
              <div className="d-flex flex-wrap">
                {selectedDoctor.timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={
                      selectedTime === time ? "success" : "outline-primary"
                    }
                    className="m-2"
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </>
          )}

          {/* BOOK BUTTON */}
          {selectedDate && selectedTime && (
            <Button variant="success" className="mt-3" onClick={handleBook}>
              Book Appointment (₹{selectedDoctor.fees})
            </Button>
          )}
        </div>
      )}

      {/* ----------------------- APPOINTMENTS TABLE ----------------------- */}
      <h4 className="mt-5">My Appointments</h4>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Doctor</th>
            <th>Center</th>
            <th>Date</th>
            <th>Time</th>
            <th>Fees</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No appointments booked yet.
              </td>
            </tr>
          ) : (
            appointments.map((appt, index) => {
              const doc = doctorsData.find((d) => d.id === appt.doctorId);
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{doc.name}</td>
                  <td>{appt.center}</td>
                  <td>{appt.date}</td>
                  <td>{appt.time}</td>
                  <td>₹{doc.fees}</td>
                  <td>{appt.status}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </Table>
    </div>
  );
}
