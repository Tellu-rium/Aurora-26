import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { useCtf } from "./CtfContext";

export const useCtfNavigation = () => {
    const navigate = useNavigate();
    const { isAuthenticated, loading: authLoading } = useAuth();
    const { isRegistered, isPaid, loading: ctfLoading } = useCtf();

    const decideCtfNavigation = () => {
        console.log("useCtfNavigation: decideCtfNavigation triggered", {
            isAuthenticated,
            isRegistered,
            isPaid,
            authLoading,
            ctfLoading
        });

        if (authLoading || ctfLoading) {
            console.log("useCtfNavigation: Loading...");
            return;
        }

        if (!isAuthenticated) {
            console.log("useCtfNavigation: Redirecting to login");
            navigate("/login");
        } else if (!isRegistered) {
            console.log("useCtfNavigation: Redirecting to register");
            navigate("/ctf/register");
        } else if (!isPaid) {
            console.log("useCtfNavigation: Redirecting to payment");
            navigate("/ctf/payment");
        } else {
            console.log("useCtfNavigation: Access granted -> challenges");
            navigate("/ctf/challenges");
        }
    };

    return { decideCtfNavigation };
};
