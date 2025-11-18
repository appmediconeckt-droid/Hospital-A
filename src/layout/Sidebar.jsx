import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ collapsed, menuItemClick }) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("userRole"); // ROLE GET HERE

  const isActive = (path) => location.pathname === path;

  const Menu = {
    superadmin: [
      { path: "/superadmin", label: "Dashboard" },
      { path: "/addadmin", label: "AdminAdd" },
      { path: "/adminlist", label: "AdminList" },
      { path: "/AdminUsage", label: "AdminCenter" },
      { path: "/AdminEarnings", label: "AdminErning" },
    ],

    admin: [
      { path: "/admindashboard", label: "Admin" },
      { path: "/adminappointments", label: "Appointments" },
      { path: "/adddoctor", label: "All Doctor" },
      { path: "/addstaff", label: "All Staff" },
      { path: "/assignstafftodoctor", label: "Assign Staff" },
      { path: "/doctorlist", label: "Doctor List" },
      { path: "/stafflist", label: "Staff List" },
    ],

    doctor: [
      { path: "/doctor-dashboard", label: "Doctor Dashboard" },
    ],

    "multi-doctor": [
      { path: "/multi-center-doctor-dashboard", label: "Multi Doctor Dashboard" },
    ],

    patient: [
      { path: "/patient-dashboard", label: "Patient Dashboard" },
    ]
  };

  const finalMenu = Menu[role] || [];

  return (
    <div className={`sidebar-container ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar">
        <ul className="menu">
          {finalMenu.map((item, index) => (
            <li key={index} className={`menu-item ${isActive(item.path) ? "active" : ""}`}>
              <div
                className="menu-link menu-i"
                onClick={() => { navigate(item.path); menuItemClick(); }}
              >
                <i className="fa-solid fa-cubes"></i>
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
