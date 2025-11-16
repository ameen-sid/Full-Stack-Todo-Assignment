import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store";

const PublicRoute = ({ children }: { children: React.ReactNode }) => {

    const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
    return isLoggedIn ? <Navigate to="/" replace /> : children;
};

export default PublicRoute;