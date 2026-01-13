import { createContext, useState, useEffect, useContext } from "react";
import callAPI from "../api/config";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        let mounted = true;

        const checkAuth = async () => {
            try {
                const storedToken = localStorage.getItem('authToken');
                if (!storedToken) {
                    if (mounted) {
                        setIsAuthenticated(false);
                        setUser(null);
                    }
                    return;
                }

                const data = await callAPI('/api/users/me-by-token', {
                    method: 'POST',
                    body: JSON.stringify({ token: storedToken }),
                });
                if (mounted) {
                    setUser(data.user || null);
                    // keep localStorage.user in sync when we fetch user by token
                    if (data.user) {
                        localStorage.setItem('user', JSON.stringify(data.user));
                    } else {
                        localStorage.removeItem('user');
                    }
                    setIsAuthenticated(true);
                }
            } catch (error) {
                if (mounted) {
                    setIsAuthenticated(false);
                    setUser(null);
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        // Initial check
        checkAuth();

        // Refresh when other windows/tabs or login helper dispatches authChange
        const handleAuthChange = () => {
            setLoading(true);
            checkAuth();
        };

        window.addEventListener('authChange', handleAuthChange);
        window.addEventListener('storage', handleAuthChange);

        return () => {
            mounted = false;
            window.removeEventListener('authChange', handleAuthChange);
            window.removeEventListener('storage', handleAuthChange);
        };

    }, [])

    return (
        <AuthContext.Provider value={{ isAuthenticated, loading, user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);