import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // Initialize synchronously from localStorage so a page refresh on a
    // protected route doesn't briefly redirect to /login before the
    // token has a chance to load via an effect.
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("token");
        return token ? { token } : null;
    });

    const login = (token) => {

        localStorage.setItem("token", token);

        setUser({
            token: token
        });

    };

    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
