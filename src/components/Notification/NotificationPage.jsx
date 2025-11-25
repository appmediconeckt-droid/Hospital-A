// NotificationPage.jsx
import React, { useState } from "react";
import { Card } from "react-bootstrap";

export default function NotificationPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Appointment Booked",
      message: "A patient booked an appointment at City Hospital.",
      time: "10 min ago",
      read: false,
    },
    {
      id: 2,
      title: "Payment Received",
      message: "₹500 payment successfully received.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "Report Uploaded",
      message: "Lab report has been uploaded to your dashboard.",
      time: "Yesterday",
      read: true,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAll = () => setNotifications([]);

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Notifications</h2>
        {notifications.length > 0 && (
          <button className="btn btn-danger btn-sm" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center mt-5">
          <i className="fa-regular fa-bell-slash fs-1 text-muted"></i>
          <p className="mt-2 text-muted">No Notifications</p>
        </div>
      ) : (
        notifications.map((n) => (
          <Card
            key={n.id}
            className="mb-3 shadow-sm"
            style={{
              background: n.read ? "#f8f9fa" : "#e7f1ff",
              borderLeft: n.read ? "5px solid #6c757d" : "5px solid #0d6efd",
            }}
          >
            <Card.Body className="d-flex justify-content-between">
              <div>
                <h5 className="fw-bold">{n.title}</h5>
                <p className="m-0 text-muted">{n.message}</p>
                <small className="text-secondary">{n.time}</small>
              </div>

              <div className="d-flex align-items-start gap-3">

                {!n.read && (
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => markAsRead(n.id)}
                  >
                    Mark as Read
                  </button>
                )}

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => deleteNotification(n.id)}
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
}
