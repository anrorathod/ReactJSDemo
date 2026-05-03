import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/common/login";
import Register from "./pages/common/Register";
import ForgotPassword from "./pages/common/ForgotPassword";
import UserHome from "./users/UserHome";
import UserDashboard from "./users/userDashboard";
import Layout from "./layout/layout";
import Profile from "./pages/common/profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Categories from "./admin/masters/Categories";
import AddCategory from "./admin/masters/category/AddCategory";
import EditCategory from "./admin/masters/category/EditCategory";

function App() {

  const isLoggedIn = !!localStorage.getItem("token");
  //const sisLoggedIn = !!localStorage.getItem("token");
  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={isLoggedIn ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={isLoggedIn ? <Navigate to="/home" replace /> : <Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route element={<Layout />} >
            <Route path="/home" element={<UserHome />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/add-category" element={<AddCategory />} />
            <Route path="/edit-category/:id" element={<EditCategory />} />
          </Route>
        </Routes>
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </>
  );
}

export default App;