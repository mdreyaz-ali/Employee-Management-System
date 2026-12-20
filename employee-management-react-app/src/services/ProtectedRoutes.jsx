
import React from "react";
import { useAuth } from "./AuthProvider";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children, allowedRole }) => {

    const { isAuth, role } = useAuth();

    if (!isAuth) {
        return <Navigate to="/login" replace />;
    }
if (allowedRole && role !== allowedRole) {
    if (role === "ADMIN") {
        return <Navigate to="/admin-dashboard" replace />;
    }

    return <Navigate to="/employee-dashboard" replace />;
}

    return children;
};

export default ProtectedRoutes;
