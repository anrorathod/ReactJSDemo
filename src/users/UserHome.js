import React, { useState, useEffect } from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import UserDashboard from "./userDashboard";



function Services() {
    return <h3>Services Page 🛠️</h3>;
}

function UserHome() {


    return (

        <h3>Home</h3>

    );
}

export default UserHome;