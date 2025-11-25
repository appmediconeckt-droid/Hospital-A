import React, { useState } from "react";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react"; // icons
import "bootstrap/dist/css/bootstrap.min.css";

export default function ChangePasswordPage({ authToken = null, apiUrl = "/api/change-password", onSuccess = null }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function passwordStrength(pw) {
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }

  function strengthLabel(score) {
    return ["Weak", "Weak", "Okay", "Good", "Strong"][score] || "";
  }

  function validateBeforeSubmit() {
    setError(null);
    setSuccess(null);

    if (!currentPassword) return setError("Please enter your current password."), false;
    if (!newPassword) return setError("Please enter a new password."), false;
    if (newPassword !== confirmPassword) return setError("New password and confirmation do not match."), false;

    const score = passwordStrength(newPassword);
    if (newPassword.length < 8 || score < 2) return setError("Password too weak."), false;
    if (newPassword === currentPassword) return setError("New password must be different."), false;
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateBeforeSubmit()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = { currentPassword, newPassword };
      const headers = { "Content-Type": "application/json" };
      if (authToken) headers.Authorization = `Bearer ${authToken}`;

      const resp = await axios.post(apiUrl, payload, { headers });

      if (resp?.data?.success || resp.status === 200) {
        setSuccess(resp.data.message || "Password changed successfully.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        onSuccess && onSuccess(resp.data);
      } else {
        setError(resp?.data?.message || "Unexpected server response.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Network error");
    } finally {
      setLoading(false);
    }
  }

  const strength = passwordStrength(newPassword);

  return (
    <div className="container d-flex justify-content-center align-items-center p-4 mt-4 ">
      <div className="card shadow p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h3 className="text-center mb-3">Change Password</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {/* Current Password */}
          <label className="form-label">Current Password</label>
          <div className="input-group mb-3">
            <input
              type={showCurrent ? "text" : "password"}
              className="form-control"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
            <span className="input-group-text" onClick={() => setShowCurrent(!showCurrent)} style={{ cursor: "pointer" }}>
              {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* New Password */}
          <label className="form-label">New Password</label>
          <div className="input-group mb-2">
            <input
              type={showNew ? "text" : "password"}
              className="form-control"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <span className="input-group-text" onClick={() => setShowNew(!showNew)} style={{ cursor: "pointer" }}>
              {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* Strength bar */}
          <div className="progress mb-3" style={{ height: "6px" }}>
            <div
              className={`progress-bar ${
                strength <= 1 ? "bg-danger" : strength === 2 ? "bg-warning" : "bg-success"
              }`}
              style={{ width: `${(strength / 4) * 100}%` }}
            ></div>
          </div>
          {/* <small className="text-muted">{strengthLabel(strength)}</small> */}

          {/* Confirm Password */}
          <label className="form-label mt-3">Confirm New Password</label>
          <div className="input-group mb-4">
            <input
              type={showConfirm ? "text" : "password"}
              className="form-control"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <span className="input-group-text" onClick={() => setShowConfirm(!showConfirm)} style={{ cursor: "pointer" }}>
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          <button className="btn btn-primary w-100" type="submit" disabled={loading}>
            {loading ? "Updating..." : "Change Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
