import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";
import { useState } from "react";
import Login from "./authtication/Login";
import Signup from "./authtication/Signup";
import SuperAdminDashboard from "./components/SuperAdminDashboard/SuperAdminDashboard";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";
import AdminAppointments from "./components/AdminDashboard/AdminAppointments";
import AddDoctor from "./components/AdminDashboard/AddDoctor";
import AddStaff from "./components/AdminDashboard/AddStaff";
import AssignStaffToDoctor from "./components/AdminDashboard/AssignStaffToDoctor";
import DoctorList from "./components/AdminDashboard/DoctorList";
import StaffList from "./components/AdminDashboard/StaffList";
import CentersList from "./components/SuperAdminDashboard/CentersList";
import DoctorsList from "./components/SuperAdminDashboard/DoctorsList";
import PatientsList from "./components/SuperAdminDashboard/PatientsList";
import AllStaffList from "./components/SuperAdminDashboard/AllStaffList";
import AdminList from "./components/SuperAdminDashboard/AdminList";
import AdminProfile from "./components/SuperAdminDashboard/AdminProfile";
// import MDoctorDashboard from "./components/MultiCenterDoctorDashboard/MDoctorDashboard";
// import DoctorStaffList from "./components/MultiCenterDoctorDashboard/MDoctorStaffList";
// import Appointments from "./components/MultiCenterDoctorDashboard/Appointment";
// import Chat from "./components/MultiCenterDoctorDashboard/Chat";
// import ScheduleAppointments from "./components/MultiCenterDoctorDashboard/ScheduleAppointments";
import DoctorDashboard from "./components/DoctorDashboard/DoctorDashboard";
import DoctorAppointmentSchedule from "./components/DoctorDashboard/DoctorAppointmentSchedule";
import StaffAssignList from "./components/DoctorDashboard/StaffAssignList";
import DChat from "./components/DoctorDashboard/DChat";
import StaffDashboard from "./components/StaffDashboard/StaffDashboard";
import AssignedPatients from "./components/StaffDashboard/AssignedStaff";
import PatientDashboard from "./components/PatientDashboard/PatientDashboard";
import VitalsCard from "./components/PatientDashboard/VitalsCard";
import AppointmentsList from "./components/PatientDashboard/AppointmentsList";
import Prescriptions from "./components/PatientDashboard/Prescriptions";
import PatientRequests from "./components/DoctorDashboard/PatientRequests";
import BookingManagement from "./components/PatientDashboard/BookingManagement";
import PatientProfile from "./components/Profile/Profile";
import NotificationPage from "./components/Notification/NotificationPage";
import AddCenterPage from "./components/SuperAdminDashboard/AllCenter";
import ChangePasswordPage from "./components/ChangePassword/ChangePassword";
import PermissionPage from "./components/SuperAdminDashboard/Permissions";

// import PatientDashboard from "./components/PatientDashboard/PatientDashboard";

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
              <Route path="/patientprofile" element={<PatientProfile />} />
              <Route path="/notifications" element={<NotificationPage />} />
              <Route path="/changepassword" element={<ChangePasswordPage />} />

              {/* superadmin */}

              <Route path="/superadmin" element={<SuperAdminDashboard />} />

              <Route path="/allstaff" element={<AllStaffList />} />
              <Route path="/centers" element={<CentersList />} />
              <Route path="/doctors" element={<DoctorsList />} />
              <Route path="/patients" element={<PatientsList />} />
              <Route path="/admin/:id" element={<AdminProfile />} />
              <Route path="/adminlist" element={<AdminList />} />
              <Route path="/addcenter" element={<AddCenterPage />} />
              <Route path="/permissions" element={<PermissionPage />} />

              {/* admin */}

              <Route path="/admindashboard" element={<AdminDashboard />} />
              <Route
                path="/adminappointments"
                element={<AdminAppointments />}
              />
              <Route path="/adddoctor" element={<AddDoctor />} />
              <Route path="/addstaff" element={<AddStaff />} />
              <Route
                path="/assignstafftodoctor"
                element={<AssignStaffToDoctor />}
              />
              <Route path="/doctorlist" element={<DoctorList />} />
              <Route path="/stafflist" element={<StaffList />} />

              {/* MultiCenterDoctor */}
              {/* <Route path="/mdoctordashboard" element={<MDoctorDashboard />} />
              <Route path="/mstafflist" element={<DoctorStaffList />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/chat/:id" element={<Chat />} />
              <Route
                path="/scheduleappointments"
                element={<ScheduleAppointments />} */}
              /

              {/* Doctor */}
              <Route path="/doctordashboard" element={<DoctorDashboard />} />
              <Route
                path="/appointmentlist"
                element={<DoctorAppointmentSchedule />}
              />
              <Route path="/doctorstaff" element={<StaffAssignList />} />
              <Route path="/doctorchat/:id" element={<DChat />} />
              <Route path="/patientrequests" element={<PatientRequests />} />

              {/* Staff Dashboard */}
              <Route path="/staffdashboard" element={<StaffDashboard />} />
              <Route path="/assignedstaff" element={<AssignedPatients />} />

              {/* Patient Dashboard */}
              <Route path="/patientdashboard" element={<PatientDashboard />} />
              <Route path="/patientvitals" element={<VitalsCard />} />
              <Route
                path="/patientappointments"
                element={<AppointmentsList />}
              />
              <Route path="/patientprescriptions" element={<Prescriptions />} />
              <Route path="/patientbooking" element={<BookingManagement />} />
            </Routes>
          </div>
        </div>
      )}
    </>
  );
}
export default App;
