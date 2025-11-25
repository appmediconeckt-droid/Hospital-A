import React, { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";

export default function StaffDashboard() {
  // STAFF STATIC DETAILS
  const staff = {
    name: "Sanjay Sutar",
    role: "Nurse",
    phone: "9876543210",
    shift: "9:00 AM - 3:00 PM",
  };

  // STATES
  const [isWorking, setIsWorking] = useState(false);
  const [loginTime, setLoginTime] = useState(null);
  const [logoutTime, setLogoutTime] = useState(null);
  const [totalTime, setTotalTime] = useState("00:00:00");
  const [seconds, setSeconds] = useState(0);

  // STATS
  const stats = [
    { title: "Total Patients Assigned", value: 12 },
    { title: "Centers Assigned", value: 3 },
    { title: "Active Patients", value: 8 },
    { title: "Today Tasks Done", value: 7 },
  ];

  // TIMER RUNNING EFFECT
  useEffect(() => {
    let timer;
    if (isWorking) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isWorking) {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isWorking]);

  // CONVERT SECONDS → HH:MM:SS
  const formatTime = (sec) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // START WORK (ON BUTTON)
  const handleStart = () => {
    const time = new Date().toLocaleTimeString();
    setLoginTime(time);
    setIsWorking(true);
  };

  // STOP WORK (OFF BUTTON)
  const handleStop = () => {
    const time = new Date().toLocaleTimeString();
    setLogoutTime(time);
    setIsWorking(false);
    setTotalTime(formatTime(seconds));
  };

  return (
    <div className="p-4 py-4">
      <h2 className="fw-bold mb-4">Staff Dashboard</h2>

      {/* WORK BUTTONS */}
      <div className="mb-3 d-flex justify-content-between" >
        <Button
          variant="success"
          onClick={handleStart}
          disabled={isWorking}
          className="px-4"
        >
          ON
        </Button>

        <Button
          variant="danger"
          onClick={handleStop}
          disabled={!isWorking}
          className="px-4"
        >
          OFF
        </Button>
      </div>

      {/* LIVE TIMER */}
      {isWorking && (
        <h5 className="text-success fw-bold">
          ⏱ Working Time: {formatTime(seconds)}
        </h5>
      )}

      {/* STATS CARDS */}
      <div className="row mb-12">
        <div>
          <div className="row">
            {stats.map((s, index) => (
              <div className="col-md-3 mb-3" key={index}>
                <Card className="p-3 text-center shadow-sm">
                  <h6>{s.title}</h6>
                  <h3 className="fw-bold text-primary">{s.value}</h3>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Profile */}
        <div className="col-md-12 mt-4">
          <Card className="p-3 shadow-sm">
            <h5 className="fw-bold">Staff Profile</h5>
            <hr />
            <p><strong>Name:</strong> {staff.name}</p>
            <p><strong>Role:</strong> {staff.role}</p>
            <p><strong>Phone:</strong> {staff.phone}</p>
            <p><strong>Shift:</strong> {staff.shift}</p>
            <p><strong>Login Time:</strong> {loginTime || "--"}</p>
            <p><strong>Logout Time:</strong> {logoutTime || "--"}</p>
            <p>
              <strong>Total Working Time:</strong>{" "}
              {isWorking ? formatTime(seconds) : totalTime}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
