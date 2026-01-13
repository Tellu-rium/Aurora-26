import callAPI from './config.js';

/**
 * Authentication Functions
 * 
 * These functions handle user login, registration, and authentication
 * Use these to manage user accounts
 */

// ==================== LOGIN & REGISTRATION ====================

/**
 * Register a new user
 * @param {object} userData - User information
 * @returns {Promise} - User data with token
 * 
 * Example:
 * const result = await register({
 *   fullname: "John Doe",
 *   email: "john@example.com",
 *   password: "mypassword",
 *   regNo: "12345",
 *   year: 2,
 *   branch: "CSE",
 *   phone: "9876543210"
 * });
 */
export async function register(userData) {
  const response = await callAPI('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
  
  return response;
}

/**
 * Login user
 * @param {string} email
 * @param {string} password
 * @returns {Promise} - User data with token
 * 
 * Example:
 * const result = await login("john@example.com", "mypassword");
 */
export async function login(email, password) {
  const response = await callAPI('/api/users/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  
  // Save token and user info to browser storage
  if (response.token) {
    localStorage.setItem('authToken', response.token);
    if (response.user) {
      localStorage.setItem('user', JSON.stringify(response.user));
    } else {
      // If backend didn't include user payload, fetch it using token
      try {
        await getUserByToken(response.token);
      } catch (e) {
        // ignore fetch errors here; AuthProvider will handle missing user
      }
    }
    // Notify app about auth change so contexts can refresh immediately
    try {
      window.dispatchEvent(new Event('authChange'));
    } catch (e) {
      // ignore in non-browser environments
    }
  }
  
  return response;
}

/**
 * Fetch user details by sending an auth token to the backend.
 * Accepts a token string; if omitted, will use the stored `authToken`.
 * On success, stores the returned user in localStorage under `user`.
 */
export async function getUserByToken(token) {
  const authToken = token || localStorage.getItem('authToken');
  if (!authToken) throw new Error('No auth token provided');

  const response = await callAPI('/api/users/me-by-token', {
    method: 'POST',
    body: JSON.stringify({ token: authToken }),
    headers: { 'Content-Type': 'application/json' },
  });

  if (response.user) {
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  return response;
}

/**
 * Logout user - clears token from browser
 * 
 * Example:
 * logout();
 */
export function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
}

// Clear storage and notify app about auth change
export function logoutAndNotify() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  try {
    window.dispatchEvent(new Event('authChange'));
  } catch (e) {}
}

// ==================== USER INFO ====================

/**
 * Get currently logged in user
 * @returns {object|null} - User object or null if not logged in
 * 
 * Example:
 * const user = getCurrentUser();
 * console.log(user.email);
 */
export function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

/**
 * Check if user is logged in
 * @returns {boolean}
 * 
 * Example:
 * if (isLoggedIn()) {
 *   // Show dashboard
 * } else {
 *   // Show login page
 * }
 */
export function isLoggedIn() {
  return !!localStorage.getItem('authToken');
}

// ==================== PASSWORD RESET ====================

/**
 * Send password reset email
 * @param {string} email
 * @returns {Promise}
 * 
 * Example:
 * await forgotPassword("john@example.com");
 */
export async function forgotPassword(email) {
  return callAPI('/api/users/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

/**
 * Reset password with token from email
 * @param {string} resetToken - Token from email link
 * @param {string} newPassword
 * @returns {Promise}
 */
export async function resetPassword(resetToken, newPassword) {
  return callAPI(`/api/users/reset-password/${resetToken}`, {
    method: 'POST',
    body: JSON.stringify({ password: newPassword }),
  });
}

// ==================== EMAIL VERIFICATION ====================

/**
 * Send OTP to email for verification
 * @param {string} email
 * @returns {Promise}
 */
export async function sendEmailOTP(email) {
  return callAPI('/api/users/send-email-otp', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

/**
 * Verify email with OTP code
 * @param {string} email
 * @param {string} otp - 6-digit code from email
 * @returns {Promise}
 */
export async function verifyEmailOTP(email, otp) {
  return callAPI('/api/users/verify-email-otp', {
    method: 'POST',
    body: JSON.stringify({ email, otp }),
  });
}
