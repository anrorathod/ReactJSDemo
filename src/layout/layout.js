import React, { useState, useEffect } from "react";
import { Link, Routes, Route, useNavigate, Outlet } from "react-router-dom";
import UserDashboard from "../users/userDashboard";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import UserHome from "../users/UserHome";
function Layout() {
  const HEADER_HEIGHT = 56;
  const MENU_HEIGHT = 56;
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const isLoggedIn = !!localStorage.getItem("token");
    if (!isLoggedIn) {
      navigate("/login");
    }

    const user = JSON.parse(localStorage.getItem("user"));
    //console.log("User from localStorage:", user);
    //if (user) setUsername(user.displayName || user.name || "User");
    if (user) setUsername(user || "User");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <>
      <Container>
        {/* 🔷 TOP NAVBAR */}
        <Navbar
          bg={darkMode ? "dark" : "light"}
          variant={darkMode ? "dark" : "light"}
          style={{
            position: "fixed",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "1320px",
            zIndex: 1050,
            borderLeft: "1px solid #ccc",
            borderRight: "1px solid #ccc",
          }}
        >
          <Container >
            <Navbar.Brand as={Link} to="/home">MyApp</Navbar.Brand>

            <Navbar.Toggle />
            <Navbar.Collapse className="justify-content-end">
              <Nav>

                <Nav.Item className={`me-3 mt-2 ${darkMode ? "text-white" : "text-dark"}`}>
                  Welcome, {username}
                </Nav.Item>

                <Nav.Link onClick={() => setDarkMode(!darkMode)}>
                  {darkMode ? "☀️" : "🌙"}
                </Nav.Link>

                <NavDropdown title={<FaUserCircle size={22} />} align="end">
                  <NavDropdown.Item as={Link} to="/profile">
                    My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={handleLogout}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>

              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <Navbar
          className="top-menu"
          style={{
            position: "fixed",
            top: "56px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "1320px",
            zIndex: 1020,
            borderLeft: "1px solid #ccc",
            borderRight: "1px solid #ccc",
          }}
        >
          <Container >
            <Nav>
              <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>

              <NavDropdown title="Services">
                <NavDropdown.Item as={Link} to="/services">
                  All Services
                </NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Masters">
                <NavDropdown.Item as={Link} to="/categories">
                  Categories
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Container>
        </Navbar>
      </Container>
      <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-white" : "bg-light"}`} style={{
        borderLeft: "1px solid #ccc",
        borderRight: "1px solid #ccc",
        maxWidth: "1320px",
        margin: "0 auto"
      }}>

        {/* 🟦 CONTENT AREA */}
        <Container className="flex-grow-1 py-4" style={{ marginTop: "110px" }}>
          <Outlet />
        </Container>

      </div>

      <div style={{
        maxWidth: "1320px",
        zIndex: 1020,
        borderLeft: "1px solid #ccc",
        borderRight: "1px solid #ccc",
        textAlign: "center",
        margin: "0 auto"
      }}>
        {/* 🔻 FOOTER */}
        <footer className="bg-dark text-white text-center py-3 mt-auto" style={{
          maxWidth: "1320px",
          zIndex: 1020
        }}>
          © 2026 MyApp |
          <a href="#" className="text-white ms-2 text-decoration-none">
            About Us
          </a>
        </footer>
      </div>
    </>
  );
}
export default Layout;