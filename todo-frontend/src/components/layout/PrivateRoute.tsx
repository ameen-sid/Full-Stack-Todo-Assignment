import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {

    const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
    return isLoggedIn ? children : <Navigate to='/login' replace />
};

export default PrivateRoute;