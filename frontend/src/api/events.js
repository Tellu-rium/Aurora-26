import callAPI from './config';

/**
 * Events & Registration Functions
 * 
 * These functions handle event registrations
 * Use these to register users for workshops, speaker events, etc.
 */

// ==================== EVENT REGISTRATION ====================

/**
 * Register user for an event
 * @param {string} regNo - User's registration number
 * @param {string} eventName - Event to register for
 * @returns {Promise}
 * 
 * Valid event names:
 * - 'workshop1', 'workshop2', 'workshop3', 'workshop4', 'workshop5', 'workshop6'
 * - 'speaker' (free)
 * - 'ctf_only'
 * - 'hackathon'
 * 
 * Example:
 * await registerForEvent("12345", "workshop2");
 */
export async function registerForEvent(regNo, eventName) {
  return callAPI('/api/users/join', {
    method: 'POST',
    body: JSON.stringify({ regNo, event: eventName }),
  });
}

/**
 * Unregister user from a workshop
 * @param {string} regNo - User's registration number
 * @param {string} eventName - Workshop key (e.g., 'workshop1')
 * @returns {Promise}
 */
export async function unregisterWorkshop(regNo, eventName) {
  return callAPI('/api/users/unregister-workshop', {
    method: 'POST',
    body: JSON.stringify({ regNo, event: eventName }),
  });
}

/**
 * Check user's event registration status
 * @param {string} userId
 * @returns {Promise} - Object with event status
 * 
 * Example:
 * const status = await getEventStatus(userId);
 * console.log(status.workshops.hasPaid);
 * console.log(status.workshops.registered.workshop1);
 */
export async function getEventStatus(userId) {
  return callAPI(`/api/users/event-status/${userId}`, {
    method: 'GET',
  });
}

// ==================== ADMIN FUNCTIONS ====================

/**
 * Get list of users registered for an event (Admin only)
 * @param {string} eventName
 * @returns {Promise} - Array of users
 * 
 * Example:
 * const users = await getUsersByEvent("workshop1");
 */
export async function getUsersByEvent(eventName) {
  return callAPI(`/api/users/event-users/${eventName}`, {
    method: 'GET',
  });
}

/**
 * Get all users (Admin only)
 * @returns {Promise} - Array of all users
 */
export async function getAllUsers() {
  return callAPI('/api/users/all-users', {
    method: 'GET',
  });
}

/**
 * Admin: Add user to event manually
 * @param {string} regNo
 * @param {string} eventName
 * @returns {Promise}
 */
export async function adminAddUserToEvent(regNo, eventName) {
  return callAPI('/api/users/event/add', {
    method: 'POST',
    body: JSON.stringify({ regNo, event: eventName }),
  });
}

/**
 * Admin: Remove user from event
 * @param {string} regNo
 * @param {string} eventName
 * @returns {Promise}
 */
export async function adminRemoveUserFromEvent(regNo, eventName) {
  return callAPI('/api/users/event/remove', {
    method: 'POST',
    body: JSON.stringify({ regNo, event: eventName }),
  });
}
