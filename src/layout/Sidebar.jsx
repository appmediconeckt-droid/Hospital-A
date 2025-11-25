import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ collapsed, menuItemClick }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("userRole");

  const isActive = (path) => location.pathname === path;

  const Menu = {
    superadmin: [
      { path: "/superadmin", label: "Dashboard", icon: "fa-solid fa-gauge" },
      { path: "/adminlist", label: "Admin", icon: "fa-solid fa-user-shield" },
      { path: "/addcenter", label: "Center", icon: "fa-solid fa-hospital" },
      // { path: "/permissions", label: "Permissions", icon: "fa-solid fa-lock" },
    ],

    admin: [
      { path: "/admindashboard", label: "Dashboard", icon: "fa-solid fa-gauge" },
      { path: "/adminappointments", label: "Appointments", icon: "fa-solid fa-calendar-check" },
      { path: "/adddoctor", label: "All_Doctor", icon: "fa-solid fa-user-doctor" },
      { path: "/addstaff", label: "All_Staff", icon: "fa-solid fa-users-gear" },
      { path: "/assignstafftodoctor", label: "Assign_Staff", icon: "fa-solid fa-user-tag" },
      { path: "/doctorlist", label: "Doctor_List", icon: "fa-solid fa-stethoscope" },
      { path: "/stafflist", label: "Staff_List", icon: "fa-solid fa-user-group" },
    ],

    doctor: [
      { path: "/doctordashboard", label: "Dashboard", icon: "fa-solid fa-gauge" },
      { path: "/appointmentlist", label: "Appointments", icon: "fa-solid fa-calendar-days" },
      { path: "/doctorstaff", label: "Staff", icon: "fa-solid fa-users" },
      { path: "/patientrequests", label: "Requests", icon: "fa-solid fa-envelope-open-text" },
    ],

    // "multi-doctor": [
    //   { path: "/mdoctordashboard", label: "Dashboard", icon: "fa-solid fa-gauge" },
    //   { path: "/mstafflist", label: "Staff", icon: "fa-solid fa-users-line" },
    //   { path: "/appointments", label: "Request", icon: "fa-solid fa-file-medical" },
    //   { path: "/scheduleappointments", label: "Appointments", icon: "fa-solid fa-calendar-day" },
    // ],

    staff: [
      { path: "/staffdashboard", label: "Dashboard", icon: "fa-solid fa-gauge" },
      { path: "/assignedstaff", label: "Assigned", icon: "fa-solid fa-clipboard-check" },
    ],

    patient: [
      { path: "/patientdashboard", label: "Dashboard", icon: "fa-solid fa-gauge" },
      { path: "/patientvitals", label: "Vitals", icon: "fa-solid fa-heart-pulse" },
      { path: "/patientprescriptions", label: "Medications", icon: "fa-solid fa-pills" },
      { path: "/patientappointments", label: "Appointments", icon: "fa-solid fa-calendar-check" },
      { path: "/patientbooking", label: "Booking", icon: "fa-solid fa-calendar-plus" },
    ],
  };

  const finalMenu = Menu[role] || [];

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar">
        <ul className="menu">
          {finalMenu.map((item, index) => (
            <li
              key={index}
              className={`menu-item ${isActive(item.path) ? "active" : ""}`}
            >
              <div
                className="menu-link menu-i"
                onClick={() => {
                  navigate(item.path);
                  menuItemClick();
                }}
              >
                <i className={`${item.icon} menu-icon`}></i>
                <span className="menu-text">{item.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
