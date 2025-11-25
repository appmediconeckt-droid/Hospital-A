import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
  return (
    <>
      <nav
        className="navbar  shadow-sm"
        style={{
          position: "fixed",
          width: "100%",
          top: 0,
          zIndex: 1000,
          
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">

          {/* Left Section */}
          <div className="d-flex align-items-center">

            {/* Brand Text */}
            <h1 className="brand-title fw-bold m-0">
              <span className="full-text">Mediconeckt</span>
              <span className="short-text">M</span>
            </h1>

            {/* Hamburger Icon */}
            <div className="ms-3 " onClick={toggleSidebar} style={{ cursor: "pointer" }}>
              <i className="fa fa-bars fs-3"></i>
            </div>

          </div>

          {/* Right Section */}
          <div className="d-flex align-items-center">

            {/* Bell Icon */}
            <Link className="me-3 d-flex align-items-center" to="/notifications" style={{ textDecoration: "none" }}>
              <i className="fa-solid fa-bell fs-4 text-dark"></i>
            </Link>

            {/* Profile Dropdown */}
            <div className="dropdown">
              <div
                className="fw-bold p-1 rounded-4 d-flex align-items-center"
                style={{ cursor: "pointer" }}
                data-bs-toggle="dropdown"
              >
                <i className="fa-solid fa-circle-user fs-2 text-dark"></i>
              </div>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link className="dropdown-item" to="/patientprofile">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/changepassword">
                    Change Password
                  </Link>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <Link className="dropdown-item" to="/">
                    Logout
                  </Link>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;
