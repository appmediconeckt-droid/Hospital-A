import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 NEW
import "./Login.css";
export default function Login() {
  const navigate = useNavigate();

  const users = [
    {
      email: "doctor@gmail.com",
      password: "123456",
      role: "doctor",
      path: "/doctordashboard",
    },
    // {
    //   email: "multidoctor@gmail.com",
    //   password: "123456",
    //   role: "multi-doctor",
    //   path: "/mdoctordashboard",
    // },
    {
      email: "admin@gmail.com",
      password: "123456",
      role: "admin",
      path: "/admindashboard",
    },
    {
      email: "super@gmail.com",
      password: "123456",
      role: "superadmin",
      path: "/superadmin",
    },
     {
      email: "staff@gmail.com",
      password: "123456",
      role: "staff",
      path: "/staffdashboard",
    },
  ];

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 NEW

  const handleLogin = () => {
    const findUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!findUser) {
      localStorage.setItem("userRole", "patient");
      navigate("/patientdashboard");
      return;
    }

    const userRole = findUser.role ? findUser.role : "patient";
    const path = findUser.path ? findUser.path : "/patientdashboard";

    localStorage.setItem("userRole", userRole);
    navigate(path);




    
  };

  

  return (
    <div className="login-wrapper mt-5">
      <div className="d-flex flex-column justify-content-center align-items-center mt-5">
        <div className="p-4 shadow  bg-white" style={{ width: "300px",borderRadius:"20px" }}>
          <div className="text-center mb-3">
            <img
              src="/logo192.png"
              alt="logo"
              style={{ width: "80px", height: "80px" }}
            />
          </div>
          <h1 className="fw-bold" style={{ color: "#2d6cdf" }}>
            Mediconeckt
          </h1>
          <p className="text-muted fs-5 text-center">
            Inspire. Engage. Connect Online.
          </p>

          <input
            type="text"
            placeholder="Email"
            className="form-control mb-3 p-2"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* PASSWORD + EYE ICON */}
          <div className="position-relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="form-control mb-3 p-2"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            {/* Eye Icon */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "8px",
                cursor: "pointer",
                fontSize: "18px",
                color: "#555",
              }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {error && <p className="text-danger text-center">{error}</p>}

          <button
            onClick={handleLogin}
            className="btn btn-primary w-100 fw-bold"
          >
            Login
          </button>

          <div className="mt-2 text-center">
            <Link to="/signup">New Patient? Create Account</Link>
          </div>
        </div>

        <div className="mt-3 text-center">
          <p className="text-muted">Quick Demo:</p>
          <div className="d-flex gap-2 flex-wrap justify-content-center">
            <button
              className="btn btn-outline-secondary"
              onClick={() =>
                setForm({ email: "doctor@gmail.com", password: "123456" })
              }
            >
              Doctor
            </button>
            {/* <button
              className="btn btn-outline-secondary"
              onClick={() =>
                setForm({ email: "multidoctor@gmail.com", password: "123456" })
              }
            >
              Multi-Doctor
            </button> */}
            <button
              className="btn btn-outline-secondary"
              onClick={() =>
                setForm({ email: "admin@gmail.com", password: "123456" })
              }
            >
              Admin
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() =>
                setForm({ email: "staff@gmail.com", password: "123456" })
              }
            >
              Staff
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() =>
                setForm({ email: "super@gmail.com", password: "123456" })
              }
            >
              SuperAdmin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
