import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // التحقق من وجود التوكن
  const token = sessionStorage.getItem("token");
  console.log("🔒 ProtectedRoute Check | Token exists:", !!token);


  if (!token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
