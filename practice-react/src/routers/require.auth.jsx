import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router";

export default function RequireAuth({children}) {
    const location = useLocation();
    const isLoggedIn = true;

    if (isLoggedIn) return children;

    return <Navigate to="/" state={{ from: location }} replace />
}