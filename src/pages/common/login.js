import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/auth";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // 👈 important
  const emailRef = useRef(null);

  useEffect(() => {
  emailRef.current.focus();
}, []);
  
  const handleLogin = async () => {
    try {

      setLoading(true);   // 🔒 disable + show loader

      const response = await loginUser({ email, password });
      //debugger
      // console.log("Login data:", response.data);
      //console.log("User:", response.data.data[0].success,response.data.data[0].token,  response.data.data[0].user.displayName);
      if (response.data.data[0].success) {
        localStorage.setItem("user", JSON.stringify(response.data.data[0].user.displayName));
        localStorage.setItem("token", response.data.data[0].token);
       // toast.success("Login successful 🎉");
        navigate("/home"); // 👈 navigate to dashboard after login
      }
      else {
        //setError(response.data.error);
        toast.error(response.data.data[0].error); // ❌ error toast
      }
    } catch (err) {
      //setError("Invalid email or password");
    } finally {
      setLoading(false);  // 🔓 enable button again
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow p-4" style={{ width: "350px" }}>

        <h3 className="text-center mb-3">Login</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault(); // prevent page reload
          handleLogin();
        }}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            ref={emailRef}
            type="email"
            className="form-control"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="text-end mb-3">
          <Link to="/forgot-password" className="text-decoration-none">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          onClick={handleLogin}
          disabled={loading || !email || !password}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
              Logging in...
            </>
          ) : (
            "Login"
          )}
        </button>
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <div className="text-center">
          <span>New user? </span>
          <Link to="/register" className="text-decoration-none">Register</Link>
        </div>
      </form>
      </div>
    </div>
  );
}

export default Login;