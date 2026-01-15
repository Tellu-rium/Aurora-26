import callAPI from "./config";

/**
 * Hackathon Team API
 * Matches the backend controller endpoints for Team Management.
 */

// ==================== TEAM CREATION ====================

export async function createTeam(teamData) {
  return callAPI("/api/hackathon/create", {
    method: "POST",
    body: JSON.stringify(teamData),
  });
}

// ==================== LIST / GET TEAM ====================

// Get all public teams (for the list view)
export async function getPublicTeams() {
  return callAPI("/api/hackathon/list", {
    method: "GET",
  });
}

// Get specific user's team details
export async function getUserTeamByEmail(email) {
  const encoded = encodeURIComponent(email);
  return callAPI(`/api/hackathon/user-team?email=${encoded}`, {
    method: "GET",
  });
}

// ==================== JOINING TEAMS ====================

// Send a join request to a private/public team
export async function sendJoinRequest(teamId, userId) {
  return callAPI("/api/hackathon/join-request", {
    method: "POST",
    body: JSON.stringify({ teamId, userId }),
  });
}

// Join a team using a specific Team ID (from the Join Form)
export async function joinTeamById(teamId, email) {
  return callAPI("/api/hackathon/join-team-by-id", {
    method: "POST",
    body: JSON.stringify({ teamId, email }),
  });
}

// Leave the current team (or dissolve if leader)
// NOTE: Matches TeamDashboard call: leaveTeam({ email: user.email })
export async function leaveTeam({ email }) {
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

export async function approveRequest({ teamId, userId, leaderEmail }) {
  return callAPI("/api/hackathon/approve-request", {
    method: "POST",
    body: JSON.stringify({ teamId, userId, leaderEmail }),
  });
}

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

// Fallback/Legacy join (if needed based on controller 'joinTeam')
export async function joinTeam(teamId, email) {
  return callAPI("/api/hackathon/join-team", {
    method: "POST",
    body: JSON.stringify({ teamId, email }),
  });
}
