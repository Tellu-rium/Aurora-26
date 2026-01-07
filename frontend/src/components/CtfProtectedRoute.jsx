import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfProtectedRoute = ({ requiredRole = 'authenticated' }) => {
    const { isAuthenticated, loading: authLoading } = useAuth();
    const { isRegistered, isPaid, loading: ctfLoading } = useCtf();

    if (authLoading || (isAuthenticated && ctfLoading)) {
        return (
            <div className="flex items-center justify-center h-screen bg-black text-cyan-500 font-mono">
                <div className="animate-pulse">Loading Mission Data...</div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole === 'registered') {
        if (!isRegistered) {
            return <Navigate to="/ctf/register" replace />;
        }
    }

    if (requiredRole === 'paid') {
        if (!isRegistered) {
            return <Navigate to="/ctf/register" replace />;
        }
        if (!isPaid) {
            return <Navigate to="/ctf/payment" replace />;
        }
    }

    return <Outlet />;
};

export default CtfProtectedRoute;
