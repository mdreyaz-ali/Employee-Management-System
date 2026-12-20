
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {

    const [isAuth, setIsAuth] = useState(() => {
        return localStorage.getItem("isAuth") === "true";
    });

    const [role, setRole] = useState(() => {
        return localStorage.getItem("role");
    });

    const login = (userRole) => {
        setIsAuth(true);
        setRole(userRole);

        localStorage.setItem("isAuth", "true");
        localStorage.setItem("role", userRole);
    };

    const logout = () => {
        setIsAuth(false);
        setRole(null);

        localStorage.removeItem("isAuth");
        localStorage.removeItem("role");
    };

    return (
        <AuthContext.Provider value={{ isAuth, role, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
