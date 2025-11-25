import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ROLES = ["Admin", "Doctor", "Staff", "Patient"];

// Permission Options
const PERMISSIONS = [
  "View Dashboard",
  "Manage Users",
  "Manage Appointments",
  "View Reports",
  "Add / Edit Records",
  "Delete Records",
  "Access Billing",
];

export default function PermissionPage() {
  const [selectedRole, setSelectedRole] = useState("Admin");

  const [perm, setPerm] = useState({
    Admin: {},
    Doctor: {},
    Staff: {},
    Patient: {},
  });

  const togglePermission = (permission) => {
    setPerm((prev) => ({
      ...prev,
      [selectedRole]: {
        ...prev[selectedRole],
        [permission]: !prev[selectedRole][permission],
      },
    }));
  };

  const savePermissions = () => {
    console.log("Saved Permissions:", perm);
    alert("All Permissions Saved!");
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">SuperAdmin – Permission Manager</h2>

      <div className="row">
        {/* LEFT SIDE – ROLE SELECT */}
        <div className="col-md-4">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Select Role</h5>
            </div>
            <div className="card-body">
              <select
                className="form-select form-select-lg"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE – PERMISSION TABLE */}
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">{selectedRole} – Permissions</h5>
            </div>

            <div className="card-body">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: "70%" }}>Permission</th>
                    <th className="text-center">Allow</th>
                  </tr>
                </thead>

                <tbody>
                  {PERMISSIONS.map((p) => (
                    <tr key={p}>
                      <td>{p}</td>
                      <td className="text-center">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={perm[selectedRole][p] || false}
                          onChange={() => togglePermission(p)}
                          style={{ width: "20px", height: "20px" }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button
                onClick={savePermissions}
                className="btn btn-success w-100 mt-3 py-2"
              >
                Save Permissions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
