import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Button } from "react-bootstrap";

export default function DoctorCalendar({
  doctor,
  center,
  appointments,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime
}) {
  const getAvailableTimes = () => {
    if (!selectedDate) return [];
    return doctor.timeSlots.filter(
      t => !appointments.find(a => a.doctorId === doctor.id && a.date === selectedDate && a.time === t)
    );
  };

  return (
    <div style={{  gap: "2rem", flexWrap: "wrap" }}>
      <div style={{ flex: 1, minWidth: 300 }}>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          height={500}
          selectable={true}
          select={(info) => {
            const date = info.startStr;
            if (doctor.availableDays.includes(date)) {
              setSelectedDate(date);
              setSelectedTime("");
            } else {
              alert("Doctor not available on this day");
            }
          }}
          events={doctor.availableDays.map(d => ({ title: "Available", start: d, allDay: true }))}
        />
      </div>

      <div style={{ flex: 1, minWidth: 200,marginTop:"50px" }}>
        <h5>Available Time Slots {selectedDate && `on ${selectedDate}`}</h5>
        {selectedDate ? (
          getAvailableTimes().length > 0 ? (
            getAvailableTimes().map(time => (
              <Button
                key={time}
                className="me-2 mb-2"
                variant={selectedTime === time ? "primary" : "outline-primary"}
                onClick={() => setSelectedTime(time)}
                style={{background: selectedTime === time ? "#0d6efd" : "" }}
              >
                {time}
              </Button>
            ))
          ) : (
            <p>No slots available</p>
          )
        ) : (
          <p>Select a date from the calendar</p>
        )}
      </div>
    </div>
  );
}
