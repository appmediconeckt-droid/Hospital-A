import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";
import { useState } from "react";
import Login from "./authtication/Login";
import Signup from "./authtication/Signup";
import SuperAdminDashboard from "./components/SuperAdminDashboard/SuperAdminDashboard";
import AddAdmin from "./components/SuperAdminDashboard/AddAdmin";
import AdminList from "./components/SuperAdminDashboard/AdminList";
import AdminUsage from "./components/SuperAdminDashboard/AdminUsage";
import AdminEarnings from "./components/SuperAdminDashboard/AdminEarnings";
import AdminProfile from "./components/SuperAdminDashboard/AdminProfile";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";
import AdminAppointments from "./components/AdminDashboard/AdminAppointments";
import AddDoctor from "./components/AdminDashboard/AddDoctor";
import AddStaff from "./components/AdminDashboard/AddStaff";
import AssignStaffToDoctor from "./components/AdminDashboard/AssignStaffToDoctor";
import DoctorList from "./components/AdminDashboard/DoctorList";
import StaffList from "./components/AdminDashboard/StaffList";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const menusidebarcollaps = () => {
    setIsSidebarCollapsed(true);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const location = useLocation();

  const hideLayout =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <>
      {/* Show navbar only if layout is visible */}
      {!hideLayout && <Navbar toggleSidebar={toggleSidebar} />}

      {/* If layout is hidden (login/signup) — show only routes */}
      {hideLayout ? (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      ) : (
        // Main Layout
        <div className="main-content">
          <Sidebar
            collapsed={isSidebarCollapsed}
            menuItemClick={menusidebarcollaps}
          />

          <div
            className={`right-side-content ${
              isSidebarCollapsed ? "collapsed" : ""
            }`}
          >
            <Routes>
              {/* superadmin */}

              <Route path="/superadmin" element={<SuperAdminDashboard />} />
              <Route path="/addadmin" element={<AddAdmin />} />
              <Route path="/adminlist" element={<AdminList />} />
              <Route path="/adminusage" element={<AdminUsage />} />
              <Route path="/adminearnings" element={<AdminEarnings />} />
              <Route path="/adminprofile" element={<AdminProfile />} />

              {/* admin */}

               <Route path="/admindashboard" element={<AdminDashboard/>} />
               <Route path="/adminappointments" element={<AdminAppointments/>} />
               <Route path="/adddoctor" element={<AddDoctor/>} />
               <Route path="/addstaff" element={<AddStaff/>} />
               <Route path="/assignstafftodoctor" element={<AssignStaffToDoctor/>} />
               <Route path="/doctorlist" element={<DoctorList/>} />
               <Route path="/stafflist" element={<StaffList/>} />
               
            </Routes>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
