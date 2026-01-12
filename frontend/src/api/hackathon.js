// import callAPI from './config';

// /**
//  * Hackathon Team Functions
//  *
//  * These functions handle hackathon team management
//  * Users must pay for hackathon before creating/joining teams
//  */

// // ==================== TEAM CREATION ====================

// /**
//  * Create a new hackathon team
//  * @param {object} teamData
//  * @returns {Promise} - Created team with teamId
//  *
//  * Example:
//  * const team = await createTeam({
//  *   teamName: "Code Warriors",
//  *   email: user.email,
//  *   visibility: "public",  // or "private"
//  *   description: "We love coding!"
//  * });
//  * console.log(team.teamId); // e.g., "TEAM-ABC123"
//  */
// export async function createTeam(teamData) {
//   return callAPI('/api/hackathon/create', {
//     method: 'POST',
//     body: JSON.stringify(teamData),
//   });
// }

// // ==================== JOINING TEAMS ====================

// /**
//  * Send request to join a team
//  * @param {string} teamId - MongoDB _id of the team
//  * @param {string} userId - Your user ID
//  * @returns {Promise}
//  *
//  * Example:
//  * await sendJoinRequest("65f1a2b3c4d5e6f7g8h9i0j1", userId);
//  */
// export async function sendJoinRequest(teamId, userId) {
//   return callAPI('/api/hackathon/join-request', {
//     method: 'POST',
//     body: JSON.stringify({ teamId, userId }),
//   });
// }

// /**
//  * Join a public team directly (no approval needed)
//  * @param {string} teamId
//  * @param {string} email - Your email
//  * @returns {Promise}
//  */
// export async function joinTeam(teamId, email) {
//   return callAPI('/api/hackathon/join-team', {
//     method: 'POST',
//     body: JSON.stringify({ teamId, email }),
//   });
// }

// /**
//  * Leave your current team
//  * @param {string} teamId
//  * @param {string} email - Your email
//  * @returns {Promise}
//  */
// export async function leaveTeam(teamId, email) {
//   return callAPI('/api/hackathon/leave-team', {
//     method: 'POST',
//     body: JSON.stringify({ teamId, email }),
//   });
// }

// // ==================== TEAM LEADER FUNCTIONS ====================

// /**
//  * Accept a join request (Team leader only)
//  * @param {string} teamId
//  * @param {string} userId - User to accept
//  * @returns {Promise}
//  */
// export async function acceptJoinRequest(teamId, userId) {
//   return callAPI('/api/hackathon/accept-request', {
//     method: 'POST',
//     body: JSON.stringify({ teamId, userId }),
//   });
// }

// /**
//  * Reject a join request (Team leader only)
//  * @param {string} teamId
//  * @param {string} userId - User to reject
//  * @returns {Promise}
//  */
// export async function rejectJoinRequest(teamId, userId) {
//   return callAPI('/api/hackathon/reject-request', {
//     method: 'POST',
//     body: JSON.stringify({ teamId, userId }),
//   });
// }

// // ==================== GET TEAM INFO ====================

// /**
//  * Get all public teams
//  * @returns {Promise} - Array of teams
//  *
//  * Example:
//  * const teams = await getAllTeams();
//  * teams.forEach(team => console.log(team.teamName));
//  */
// export async function getAllTeams() {
//   return callAPI('/api/hackathon/all-teams', {
//     method: 'GET',
//   });
// }

// /**
//  * Get your team by email
//  * @param {string} email
//  * @returns {Promise} - Your team data
//  *
//  * Example:
//  * const myTeam = await getUserTeam(user.email);
//  */
// export async function getUserTeam(email) {
//   return callAPI('/api/hackathon/user-team', {
//     method: 'POST',
//     body: JSON.stringify({ email }),
//   });
// }

// /**
//  * Get team by team code (e.g., TEAM-ABC123)
//  * @param {string} teamCode - The team code
//  * @returns {Promise} - Team data
//  */
// export async function getTeamByCode(teamCode) {
//   return callAPI('/api/hackathon/team-by-id', {
//     method: 'POST',
//     body: JSON.stringify({ teamId: teamCode }),
//   });
// }

// src/api/hackathon.js
import callAPI from "./config";

/**
 * This file exports the exact functions that hackathonPage.jsx imports:
 * approveRequest, checkLeader, createTeam, getPublicTeams, getUserTeamByEmail,
 * joinTeam, leaveTeam, rejectRequest, removeMember, sendJoinRequest,
 * toggleVisibility, updateDescription
 *
 * All endpoints match your backend router:
 * /create, /join-request, /join-team, /list, /user-team (GET ?email=),
 * /check-leader, /toggle-visibility, /approve-request, /reject-request,
 * /update-description, /remove-member, /leave
 */

// ==================== TEAM CREATION ====================
export async function createTeam(teamData) {
  return callAPI("/api/hackathon/create", {
    method: "POST",
    body: JSON.stringify(teamData),
  });
}

// ==================== LIST / GET TEAM ====================

// Your backend: GET /api/hackathon/list
export async function getPublicTeams() {
  return callAPI("/api/hackathon/list", {
    method: "GET",
  });
}

// Your backend: GET /api/hackathon/user-team?email=...
export async function getUserTeamByEmail(email) {
  const encoded = encodeURIComponent(email);
  return callAPI(`/api/hackathon/user-team?email=${encoded}`, {
    method: "GET",
  });
}

// ==================== JOINING TEAMS ====================

export async function sendJoinRequest(teamId, userId) {
  return callAPI("/api/hackathon/join-request", {
    method: "POST",
    body: JSON.stringify({ teamId, userId }),
  });
}

export async function joinTeam(teamId, email) {
  return callAPI("/api/hackathon/join-team", {
    method: "POST",
    body: JSON.stringify({ teamId, email }),
  });
}

export async function joinTeamById(teamId, email) {
  return callAPI("/api/hackathon/join-team-by-id", {
    method: "POST",
    body: JSON.stringify({ teamId, email }),
  });
}

// Your backend: POST /api/hackathon/leave  (expects { email })
export async function leaveTeam(email) {
  return callAPI("/api/hackathon/leave", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

// ==================== LEADER FUNCTIONS ====================

export async function checkLeader(email) {
  return callAPI("/api/hackathon/check-leader", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function toggleVisibility({ teamId, leaderEmail, visibility }) {
  return callAPI("/api/hackathon/toggle-visibility", {
    method: "POST",
    body: JSON.stringify({ teamId, leaderEmail, visibility }),
  });
}

export async function updateDescription({ teamId, leaderEmail, description }) {
  return callAPI("/api/hackathon/update-description", {
    method: "POST",
    body: JSON.stringify({ teamId, leaderEmail, description }),
  });
}

// Your backend: POST /api/hackathon/approve-request
export async function approveRequest({ teamId, userId, leaderEmail }) {
  return callAPI("/api/hackathon/approve-request", {
    method: "POST",
    body: JSON.stringify({ teamId, userId, leaderEmail }),
  });
}

// Your backend: POST /api/hackathon/reject-request
export async function rejectRequest({ teamId, userId, leaderEmail }) {
  return callAPI("/api/hackathon/reject-request", {
    method: "POST",
    body: JSON.stringify({ teamId, userId, leaderEmail }),
  });
}

export async function removeMember({ teamId, userId, leaderEmail }) {
  return callAPI("/api/hackathon/remove-member", {
    method: "POST",
    body: JSON.stringify({ teamId, userId, leaderEmail }),
  });
}

