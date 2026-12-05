import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const loggedUser = users.find(
            (u) =>
                u.email === email &&
                u.password === password &&
                u.status === "ACTIVE"
        );

        if (loggedUser) {

            const { password, ...safeUser } = loggedUser;

            setUser(safeUser);
            localStorage.setItem("user", JSON.stringify(safeUser));

            return true;
        }

        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);