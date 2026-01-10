import callAPI from './config';

/**
 * Hackathon Team Functions
 * 
 * These functions handle hackathon team management
 * Users must pay for hackathon before creating/joining teams
 */

// ==================== TEAM CREATION ====================

/**
 * Create a new hackathon team
 * @param {object} teamData
 * @returns {Promise} - Created team with teamId
 * 
 * Example:
 * const team = await createTeam({
 *   teamName: "Code Warriors",
 *   email: user.email,
 *   visibility: "public",  // or "private"
 *   description: "We love coding!"
 * });
 * console.log(team.teamId); // e.g., "TEAM-ABC123"
 */
export async function createTeam(teamData) {
  return callAPI('/api/hackathon/create', {
    method: 'POST',
    body: JSON.stringify(teamData),
  });
}

// ==================== JOINING TEAMS ====================

/**
 * Send request to join a team
 * @param {string} teamId - MongoDB _id of the team
 * @param {string} userId - Your user ID
 * @returns {Promise}
 * 
 * Example:
 * await sendJoinRequest("65f1a2b3c4d5e6f7g8h9i0j1", userId);
 */
export async function sendJoinRequest(teamId, userId) {
  return callAPI('/api/hackathon/join-request', {
    method: 'POST',
    body: JSON.stringify({ teamId, userId }),
  });
}

/**
 * Join a public team directly (no approval needed)
 * @param {string} teamId
 * @param {string} email - Your email
 * @returns {Promise}
 */
export async function joinTeam(teamId, email) {
  return callAPI('/api/hackathon/join-team', {
    method: 'POST',
    body: JSON.stringify({ teamId, email }),
  });
}

/**
 * Leave your current team
 * @param {string} teamId
 * @param {string} email - Your email
 * @returns {Promise}
 */
export async function leaveTeam(teamId, email) {
    return callAPI('/api/hackathon/leave-team', {
        method: 'POST',
        body: JSON.stringify({ teamId, email }),
    });
}

// ==================== TEAM LEADER FUNCTIONS ====================

/**
 * Accept a join request (Team leader only)
 * @param {string} teamId
 * @param {string} userId - User to accept
 * @returns {Promise}
 */
export async function acceptJoinRequest(teamId, userId) {
  return callAPI('/api/hackathon/accept-request', {
    method: 'POST',
    body: JSON.stringify({ teamId, userId }),
  });
}

/**
 * Reject a join request (Team leader only)
 * @param {string} teamId
 * @param {string} userId - User to reject
 * @returns {Promise}
 */
export async function rejectJoinRequest(teamId, userId) {
  return callAPI('/api/hackathon/reject-request', {
    method: 'POST',
    body: JSON.stringify({ teamId, userId }),
  });
}

// ==================== GET TEAM INFO ====================

/**
 * Get all public teams
 * @returns {Promise} - Array of teams
 * 
 * Example:
 * const teams = await getAllTeams();
 * teams.forEach(team => console.log(team.teamName));
 */
export async function getAllTeams() {
  return callAPI('/api/hackathon/all-teams', {
    method: 'GET',
  });
}

/**
 * Get your team by email
 * @param {string} email
 * @returns {Promise} - Your team data
 * 
 * Example:
 * const myTeam = await getUserTeam(user.email);
 */
export async function getUserTeam(email) {
  return callAPI('/api/hackathon/user-team', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

/**
 * Get team by team code (e.g., TEAM-ABC123)
 * @param {string} teamCode - The team code
 * @returns {Promise} - Team data
 */
export async function getTeamByCode(teamCode) {
  return callAPI('/api/hackathon/team-by-id', {
    method: 'POST',
    body: JSON.stringify({ teamId: teamCode }),
  });
}
