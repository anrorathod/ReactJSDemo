import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { FaExclamationCircle } from "react-icons/fa";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const isMismatch =
    confirmPassword && password !== confirmPassword;

  const getPasswordStrength = (password) => {
    let score = 0;

    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        return { label: "Weak", color: "danger", width: "25%" };
      case 2:
        return { label: "Medium", color: "warning", width: "50%" };
      case 3:
        return { label: "Good", color: "info", width: "75%" };
      case 4:
        return { label: "Strong", color: "success", width: "100%" };
      default:
        return {};
    }
  };

  const strength = getPasswordStrength(password);

  const handleRegister = () => {

    // Email validation
    if (!validateEmail(email)) {
      setEmailError("Invalid email format");
      return;
    } else {
      setEmailError("");
    }

    // Password match check
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    else {
      setError("");
    }

    console.log(`Name: ${name}\nEmail: ${email}\nPassword: ${password}`);
    //alert(`Name: ${name}\nEmail: ${email}\nPassword: ${password}`);
    const user = { name: name, email: email, password: password }; // simple example

    // store in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    navigate("/home");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow p-4" style={{ width: "350px" }}>

        <h3 className="text-center mb-3">Register</h3>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="name"
            className="form-control"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="position-relative validation-wrapper">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${emailError ? "is-invalid pe-5" : ""}`}
            placeholder="Enter email"
            value={email}
            onChange={(e) => {
              const value = e.target.value;
              setEmail(value);

              if (value && !validateEmail(value)) {
                setEmailError("Invalid email format");
              } else {
                setEmailError("");
              }
            }}
          />

          {emailError && (
            <div className="error-icon">
              <FaExclamationCircle />
              <div className="error-tooltip">
                {emailError}
              </div>
            </div>
          )}

        </div>

        <div className="position-relative validation-wrapper">
          <label className="form-label">Password</label>
          <input
            type="password"
            className={`form-control ${passwordError ? "is-invalid pe-5" : ""
              }`}
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              const value = e.target.value;
              setPassword(value);

              if (value.length < 6) {
                setPasswordError("Minimum 6 characters required");
              } else {
                setPasswordError("");
              }
            }}
          />

          {/* ❗ Error Icon */}
          {passwordError && (
            <div className="error-icon">
              <FaExclamationCircle />
              <div className="error-tooltip">{passwordError}</div>
            </div>
          )}

          {/* 🔥 Strength Meter */}
          {password && (
            <div className="mt-2">
              <div className="progress" style={{ height: "6px" }}>
                <div
                  className={`progress-bar bg-${strength.color}`}
                  style={{ width: strength.width }}
                ></div>
              </div>
              <small className={`text-${strength.color}`}>
                {strength.label} password
              </small>
            </div>
          )}

        </div>

        <div className="position-relative validation-wrapper mb-3">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            className={`form-control ${isMismatch ? "is-invalid pe-5" : ""
              }`}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {isMismatch && (
            <div className="error-icon">
              <FaExclamationCircle />
              <div className="error-tooltip">
                Passwords do not match
              </div>
            </div>
          )}

        </div>

        <button className="btn btn-primary w-100 mb-3" onClick={handleRegister}>
          Register
        </button>

        {error && <div className="text-danger mt-2">{error}</div>}

        <div className="text-center">
          <span>Existing user? </span>
          <Link to="/login" className="text-decoration-none">Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;