import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate(); // 👈 important

    const handleLogin = () => {
    console.log(`Email: ${email}\nPassword: ${password}`);
    //alert(`Email: ${email}\nPassword: ${password}`);
    const user = { name: email }; // simple example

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
            
            <h3 className="text-center mb-3">Forgot Password</h3>
    
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="btn btn-primary w-100 mb-3" onClick={handleLogin}>
              Login
            </button>
            <div className="text-center">
              <div >
              <span>Remember Password? </span>
              <Link to="/login" className="text-decoration-none">
                Login
              </Link>
            </div>
              <span>New user? </span>
              <Link to="/register" className="text-decoration-none">Register</Link>
            </div>
    
          </div>
        </div>
  );
}

export default ForgotPassword;