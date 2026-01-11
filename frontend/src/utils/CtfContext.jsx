import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CtfContext = createContext();

export const CtfProvider = ({ children }) => {
    const { isAuthenticated } = useAuth();

    const [isRegistered, setIsRegistered] = useState(false);
    const [isPaid, setIsPaid] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) return;

        const fetchCtfStatus = async () => {
            setLoading(true);
            try {
                const res = await fetch("/api/ctf/status", {
                    credentials: "include",
                });

                const data = await res.json();
                setIsRegistered(data.isRegistered);
                // setIsPaid(data.isPaid); // TEMPORARY DEBUG: Prevent backend from forcing paid status
                setIsPaid(false); // Default to false from API for now
            } catch {
                setIsRegistered(false);
                setIsPaid(false);
            } finally {
                setLoading(false);
            }
        };

        fetchCtfStatus();
    }, [isAuthenticated]);

    // MOCK METHODS FOR TESTING
    const registerUser = () => {
        console.log("CtfContext: registerUser called. Setting isRegistered=true, isPaid=false");
        setIsRegistered(true);
        setIsPaid(false); // Explicitly ensure false for testing flow
    };
    const payUser = () => {
        console.log("CtfContext: payUser called. Setting isPaid=true");
        setIsPaid(true);
    };

    return (
        <CtfContext.Provider value={{ isRegistered, isPaid, loading, registerUser, payUser }}>
            {children}
        </CtfContext.Provider>
    );
};

export const useCtf = () => useContext(CtfContext);
