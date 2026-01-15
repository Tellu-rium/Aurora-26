
import axios from 'axios';

// Get base URL from env or default to localhost
// Get base URL from env or default to localhost
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE}/api`;

const getAuthHeader = () => {
    // const token = sessionStorage.getItem('adminAuth'); // Removed to fix shadowing 
    // IMPORTANT: In AdminDashboard.jsx line 23 check sessionStorage.getItem('adminAuth');
    // It seems 'adminAuth' is just a flag or the token itself.
    // Assuming backend expects Bearer token.
    // If 'adminAuth' stores just a flag "true", we might need the actual JWT token.
    // For now, I'll assume adminAuth holds the token or there is a separte 'token' storage.
    // Based on AdminDashboard.jsx: sessionStorage.setItem('adminAuth', 'true'); is likely what happens on login (mock).
    // The backend middleware `protect` verifies `req.headers.authorization.split(' ')[1]`.
    // I need to make sure I have a valid JWT. The current mock login probably just sets a flag.
    // I might need to fix the login flow to actually store the token.
    // For now, I will try to retrieve 'token' from localStorage/sessionStorage if it exists.
    
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const fetchAllUsers = async () => {
    try {
        console.log(`Fetching users from: ${API_URL}/users/admin/users`);
        const response = await axios.get(`${API_URL}/users/admin/users`, getAuthHeader());
        console.log("Users fetched:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};

export const addUserToEvent = async (regNo, eventId) => {
    try {
        const response = await axios.post(`${API_URL}/users/admin/add-event`, { regNo, event: eventId }, getAuthHeader());
        return response.data;
    } catch (error) {
        console.error("Error adding user to event:", error);
        throw error;
    }
};

export const removeUserFromEvent = async (regNo, eventId) => {
    try {
        const response = await axios.post(`${API_URL}/users/admin/remove-event`, { regNo, event: eventId }, getAuthHeader());
        return response.data;
    } catch (error) {
        console.error("Error removing user from event:", error);
        throw error;
    }
};

// New API functions for EventDashboard
export const apiGetUsers = async (event, page = 1, limit = 10) => {
    try {
        const response = await axios.get(`${API_URL}/users/event-users`, {
            params: { event, page, limit },
            ...getAuthHeader()
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching event users:", error);
        throw error;
    }
};

export const apiAddUser = async (regNo, event) => {
    return addUserToEvent(regNo, event);
};

export const apiRemoveUser = async (regNo, event) => {
    return removeUserFromEvent(regNo, event);
};

export const apiTogglePayment = async (regNo) => {
    try {
        const response = await axios.post(`${API_URL}/users/admin/toggle-payment`, { regNo }, getAuthHeader());
        return response.data;
    } catch (error) {
        console.error("Error toggling payment:", error);
        throw error;
    }
};
