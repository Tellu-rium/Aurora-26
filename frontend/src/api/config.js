/**
 * API Configuration
 * 
 * This file sets up the base URL and handles all API requests
 * All other API files use this as the foundation
 */

// Default backend URL - change this in .env file
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Main function to call the backend API
 * Automatically adds authentication token if user is logged in
 * 
 * @param {string} endpoint - API endpoint (e.g., '/api/users/login')
 * @param {object} options - Fetch options (method, body, headers, etc.)
 * @returns {Promise} - API response data
 */
async function callAPI(endpoint, options = {}) {
  const url = API_URL + endpoint;
  
  // Setup default headers
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add authentication token if available
  const token = localStorage.getItem('authToken');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    // If request failed, throw error
    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Export for use in other files
export default callAPI;
