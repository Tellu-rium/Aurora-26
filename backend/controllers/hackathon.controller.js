import Hackathon from "../models/hackathon.model.js";
import User from "../models/user.js";
import mongoose from "mongoose";
const TEAM_LIMIT = 4;

const getDisplayName = (u) =>
  u?.fullname || u?.fullName || u?.username || "Participant";

// Helper function to find team by either _id or teamId
const findTeamByIdOrTeamId = async (identifier) => {
  if (mongoose.Types.ObjectId.isValid(identifier)) {
    return await Hackathon.findById(identifier);
  }
  return await Hackathon.findOne({ teamId: identifier.trim() });
};

const generateTeamId = () =>
  `TEAM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

const getUniquTeamId = async () => {
  for (let i = 0; i < 10; i++) {
    const candidate = generateTeamId();
    const exists = await Hackathon.findOne({ teamId: candidate });
    if (!exists) return candidate;
  }
  return `TEAM-${Date.now().toString(36).toUpperCase()}`;
};

export const createTeam = async (req, res) => {
  const { teamName, email, visibility, description } = req.body;
  try {
    if (!teamName?.trim())
      return res
        .status(400)
        .json({ success: false, message: "teamName required" });
    if (!email?.trim())
      return res
        .status(400)
        .json({ success: false, message: "email required" });

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User Not Found" });
    }

    if (user.team) {
      return res.json({
        success: false,
        message: "You are already in a team.",
      });
    }

    // BUSINESS LOGIC: User must pay for hackathon event before creating a team
    // if (!user.hackathon) {
    //   return res.status(403).json({
    //     success: false,
    //     message: "You must register for the hackathon event (payment required) before creating a team.",
    //   });
    // }

    const existingTeam = await Hackathon.findOne({ teamName: teamName.trim() });
    if (existingTeam) {
      return res.json({
        success: false,
        message: "Team Already exists with that name",
      });
    }

    const teamId = await getUniquTeamId();

    const team = await Hackathon.create([
      {
        teamName: teamName.trim(),
        teamId,
        leader: user._id,
        members: [user._id],
        joinRequests: [],
        visibility,
        description,
        isRegistered: false,
      },
    ]);

    user.team = team[0]._id;
    await user.save();
    console.log(user.email, team[0].teamName, user.fullName, team[0].teamId);
    return res.status(201).json({
      success: true,
      message: "team created successfully",
      team: team[0],
    });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

export const createTeamDev = async (req, res) => {
  const {
    teamName,
    leaderId,
    visibility = "private",
    description = "",
  } = req.body;

  try {
    if (!teamName?.trim())
      return res
        .status(400)
        .json({ success: false, message: "teamName required" });
    if (!leaderId)
      return res
        .status(400)
        .json({ success: false, message: "leaderId required" });

    const existingTeam = await Hackathon.findOne({ teamName: teamName.trim() });
    if (existingTeam)
      return res
        .status(400)
        .json({ success: false, message: "Team name already exists" });

    const teamId = await getUniquTeamId();

    const team = await Hackathon.create({
      teamName: teamName.trim(),
      teamId,
      leader: leaderId,
      members: [leaderId],
      joinRequests: [],
      visibility,
      description,
      isRegistered: false,
    });

    return res.status(201).json({ success: true, team });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const teamRequest = async (req, res) => {
  const { teamId, userId } = req.body;
  try {
    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    if (user.team) {
      return res.json({ success: false, message: "You are already in a team" });
    }

    // BUSINESS LOGIC: User must pay for hackathon event before joining a team
    if (!user.hackathon) {
      return res.status(403).json({
        success: false,
        message:
          "You must register for the hackathon event (payment required) before joining a team.",
      });
    }

    const team = await findTeamByIdOrTeamId(teamId);
    if (!team) {
      return res.json({ success: false, message: "Team not found" });
    }

    // Allow requests to private teams to be stored as pending joinRequests
    // (leader will approve/reject later). Do not auto-reject private teams.

    if (team.members.length >= TEAM_LIMIT) {
      return res.json({ success: false, message: "Team is already full" });
    }

    const alreadyRequested = team.joinRequests.some(
      (id) => id.toString() === user._id.toString()
    );

    if (alreadyRequested) {
      return res.json({
        success: false,
        message: "You have already requested to join this team",
      });
    }

    team.joinRequests.push(user._id);
    await team.save();
    //request email

    return res.json({
      success: true,
      message: "Join req sent successfully",
      team,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const joinTeam = async (req, res) => {
  const { teamId, email } = req.body;
  if (!teamId || !email) {
    return res
      .status(400)
      .json({ success: false, message: "teamId and email are required" });
  }

  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    // Check if user has a team reference that actually exists
    if (user.team) {
      const userTeam = await Hackathon.findById(user.team);
      if (userTeam) {
        return res
          .status(400)
          .json({ success: false, message: "User already in a team" });
      } else {
        // Team reference is stale, clear it
        user.team = null;
        await user.save();
      }
    }

    // BUSINESS LOGIC: User must pay for hackathon event before joining a team
    if (!user.hackathon) {
      return res.status(403).json({
        success: false,
        message:
          "You must register for the hackathon event (payment required) before joining a team.",
      });
    }

    const team = await findTeamByIdOrTeamId(teamId);
    if (!team)
      return res
        .status(404)
        .json({ success: false, message: "Team not found" });

    if (team.members.length >= TEAM_LIMIT) {
      return res
        .status(400)
        .json({ success: false, message: "Team is already full" });
    }
    // avoid duplicate members
    const alreadyMember = team.members.some(
      (id) => id.toString() === user._id.toString()
    );
    if (alreadyMember)
      return res
        .status(400)
        .json({ success: false, message: "User already in this team" });

    // All team joins require leader approval (send join request)
    const alreadyRequested = team.joinRequests.some(
      (id) => id.toString() === user._id.toString()
    );
    if (alreadyRequested) {
      return res.json({
        success: false,
        message: "You have already requested to join this team",
      });
    }
    team.joinRequests.push(user._id);
    await team.save();
    return res.json({
      success: true,
      message: "Join request sent successfully",
      team,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const joinTeamById = async (req, res) => {
  const { teamId, email } = req.body;
  if (!teamId || !email) {
    return res
      .status(400)
      .json({ success: false, message: "teamId and email are required" });
  }

  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    // Check if user has a team reference that actually exists
    if (user.team) {
      const userTeam = await Hackathon.findById(user.team);
      if (userTeam) {
        return res
          .status(400)
          .json({ success: false, message: "User already in a team" });
      } else {
        // Team reference is stale, clear it
        user.team = null;
        await user.save();
      }
    }

    // BUSINESS LOGIC: User must pay for hackathon event before joining a team
    if (!user.hackathon) {
      return res.status(403).json({
        success: false,
        message:
          "You must register for the hackathon event (payment required) before joining a team.",
      });
    }

    const team = await Hackathon.findOne({ teamId: teamId.trim() });
    if (!team)
      return res
        .status(404)
        .json({ success: false, message: "Team not found" });

    if (team.members.length >= TEAM_LIMIT) {
      return res
        .status(400)
        .json({ success: false, message: "Team is already full" });
    }
    // avoid duplicate members
    const alreadyMember = team.members.some(
      (id) => id.toString() === user._id.toString()
    );
    if (alreadyMember)
      return res
        .status(400)
        .json({ success: false, message: "User already in this team" });

    // All team joins require leader approval (send join request)
    const alreadyRequested = team.joinRequests.some(
      (id) => id.toString() === user._id.toString()
    );
    if (alreadyRequested) {
      return res.json({
        success: false,
        message: "You have already requested to join this team",
      });
    }
    team.joinRequests.push(user._id);
    await team.save();
    return res.json({
      success: true,
      message: "Join request sent successfully",
      team,
    });

    user.team = team._id;
    await user.save();

    return res.json({ success: true, message: "Joined team successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

//list of public teams

export const teamList = async (req, res) => {
  try {
    const teams = await Hackathon.find({ visibility: "public" })
      .populate("leader", "fullname fullName username email")
      .populate("members", "fullname fullName username email")
      .select(
        "teamName teamId description visibility isRegistered leader members"
      );
    return res.json({ success: true, teams });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const getUserTeam = async (req, res) => {
  const { email } = req.query;
  if (!email?.trim()) {
    return res.json({ success: false, message: "email is required" });
  }

  try {
    const user = await User.findOne({ email: email.trim() }).populate({
      path: "team",
      populate: [
        {
          path: "leader",
          select: "fullname username email",
        },
        {
          path: "members",
          select: "fullname username email",
        },
        {
          path: "joinRequests",
          select: "fullname username email",
        },
      ],
    });
    if (!user) return res.json({ success: false, message: "user not found" });
    if (!user.team)
      return res.json({
        success: false,
        message: "You are not part of a team",
      });

    return res.json({
      success: true,
      team: {
        id: user.team._id,
        teamId: user.team.teamId,
        teamName: user.team.teamName,
        description: user.team.description,
        visibility: user.team.visibility,
        isRegistered: user.team.isRegistered,
        leader: user.team.leader,
        members: (user.team.members || []).map((m) => ({
          _id: m._id,
          name: getDisplayName(m),
          email: m.email,
        })),
        joinRequests: (user.team.joinRequests || []).map((j) => ({
          _id: j._id,
          name: getDisplayName(j),
          email: j.email,
        })),
      },
    });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const checkLeader = async (req, res) => {
  const { email } = req.body;
  if (!email.trim())
    return res.json({ success: false, message: "email is required" });

  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user) {
      return res.json({ success: false, message: "user not found" });
    }

    const team = await Hackathon.findOne({ leader: user._id }).select(
      "teamName teamId"
    );

    return res.json({
      success: true,
      isLeader: !!team,
      teamName: team?.teamName,
      teamId: team?.teamId,
    });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const toggleVisibility = async (req, res) => {
  const { teamId, leaderEmail, visibility } = req.body;

  if (!teamId || !leaderEmail || !visibility) {
    return res.json({
      success: false,
      message: "teamId,leaderEmail, visibility are required",
    });
  }
  if (!["public", "private"].includes(visibility)) {
    return res.json({
      success: false,
      message: "Invalid visibility. Use public or private",
    });
  }

  try {
    const leader = await User.findOne({ email: leaderEmail.trim() });
    if (!leader)
      return res.json({ success: false, message: "Leader not found" });

    const team = await findTeamByIdOrTeamId(teamId);
    if (!team) return res.json({ success: false, message: "Team not found" });

    if (team.leader.toString() !== leader._id.toString()) {
      return res.json({
        success: false,
        message: "not authorized to update this team's visibility",
      });
    }

    team.visibility = visibility;
    await team.save();
    return res.json({
      success: true,
      message: `Visibility updated to ${visibility}`,
    });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const approveRequest = async (req, res) => {
  const { teamId, userId, leaderEmail } = req.body;
  if (!teamId || !userId || !leaderEmail) {
    return res.json({
      success: false,
      message: "Teamid,userId, leaderemail are required",
    });
  }
  try {
    const leader = await User.findOne({ email: leaderEmail.trim() });
    if (!leader) {
      return res.json({ success: false, message: "Could not find leader" });
    }

    const team = await findTeamByIdOrTeamId(teamId);

    if (!team) {
      return res.json({ success: false, message: "team not found" });
    }

    if (team.leader.toString() !== leader._id.toString()) {
      return res.json({
        success: false,
        message: "Not authourized to approve requests for this team",
      });
    }

    if (team.members.length >= TEAM_LIMIT) {
      return res.json({ success: false, message: "Team is already full" });
    }

    const exists = team.joinRequests.some(
      (id) => id.toString() === userId.toString()
    );
    if (!exists) {
      return res.json({
        success: false,
        message: "No such join request found",
      });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    // Check if user has a team reference that actually exists
    if (user.team) {
      const userTeam = await Hackathon.findById(user.team);
      if (userTeam) {
        return res.json({ success: false, message: "User already in a team" });
      } else {
        // Team reference is stale, clear it
        user.team = null;
        await user.save();
      }
    }

    await Hackathon.updateOne(
      { _id: teamId },
      { $pull: { joinRequests: userId }, $addToSet: { members: userId } }
    );

    user.team = team._id;
    await user.save();

    //approvalEmail

    return res.json({ success: true, message: "Member approved successfully" });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const updateDescription = async (req, res) => {
  const { teamId, leaderEmail, description = "" } = req.body;
  if (!teamId || !leaderEmail) {
    return res.json({ success: false, message: "teamId, email required" });
  }

  try {
    const leader = await User.findOne({ email: leaderEmail.trim() });
    if (!leader) {
      return res.json({ success: false, message: "Leader not found" });
    }
    const team = await findTeamByIdOrTeamId(teamId);
    if (!team) {
      return res.json({ success: false, message: "Team not found" });
    }
    if (team.leader.toString() !== leader._id.toString()) {
      return res.json({
        success: false,
        message: "You are not authorized to change the description",
      });
    }
    team.description = description;
    await team.save();

    return res.json({
      success: true,
      message: "Updated description successfully",
    });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const rejectRequest = async (req, res) => {
  const { teamId, userId, leaderEmail } = req.body;
  if (!teamId || !userId || !leaderEmail) {
    return res.json({
      success: false,
      message: "Teamid,userId, leaderemail are required",
    });
  }
  try {
    const leader = await User.findOne({ email: leaderEmail.trim() });
    if (!leader) {
      return res.json({ success: false, message: "Could not find leader" });
    }

    const team = await findTeamByIdOrTeamId(teamId);

    if (!team) {
      return res.json({ success: false, message: "team not found" });
    }

    if (team.leader.toString() !== leader._id.toString()) {
      return res.json({
        success: false,
        message: "Not authourized to approve requests for this team",
      });
    }

    const hadRequest = team.joinRequests.some(
      (id) => id.toString() === userId.toString()
    );

    if (!hadRequest) {
      return res.json({
        success: false,
        message: "No such join request found",
      });
    }

    await Hackathon.updateOne(
      { _id: teamId },
      { $pull: { joinRequests: userId } }
    );

    const user = await User.findById(userId);
    if (user?.email) {
      //rejection email
    }

    return res.json({
      success: true,
      message: "Request rejected successfully",
    });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const removeMember = async (req, res) => {
  const { teamId, userId, leaderEmail } = req.body;
  if (!teamId || !userId || !leaderEmail) {
    return res.json({
      success: false,
      message: "Teamid,userId, leaderemail are required",
    });
  }
  try {
    const leader = await User.findOne({ email: leaderEmail.trim() });
    if (!leader) {
      return res.json({ success: false, message: "Could not find leader" });
    }

    const team = await findTeamByIdOrTeamId(teamId);

    if (!team) {
      return res.json({ success: false, message: "team not found" });
    }

    if (team.leader.toString() !== leader._id.toString()) {
      return res.json({
        success: false,
        message: "Not authourized to approve requests for this team",
      });
    }

    if (team.leader.toString() === userId.toString()) {
      return res.json({ success: false, message: "Cannot remove team leader" });
    }

    const isMember = team.members.some(
      (id) => id.toString() === userId.toString()
    );
    if (!isMember) {
      return res.json({
        success: false,
        message: "User is not a member of the team",
      });
    }

    await Hackathon.updateOne({ _id: teamId }, { $pull: { members: userId } });

    const user = await User.findById(userId);
    if (user) {
      user.team = null;
      await user.save();
    }

    if (user?.email) {
      //removal email
    }

    return res.json({ success: true, message: "Member removed successfully" });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};

export const leaveTeam = async (req, res) => {
  const { email } = req.body;

  if (!email?.trim()) {
    return res.json({ success: false, message: "Email is required" });
  }

  try {
    const user = await User.findOne({ email: email.trim() });
    if (!user) return res.json({ success: false, message: "User not found" });

    let team = null;
    if (user.team) {
      team = await Hackathon.findById(user.team);
    }

    if (!team) {
      team = await Hackathon.findOne({
        $or: [{ leader: user._id }, { members: user._id }],
      });
      if (team) {
        user.team = team._id;
        await user.save();
      }
    }

    if (!team) {
      return res.json({ success: false, message: "User not in a team" });
    }

    if (team.leader.toString() === user._id.toString()) {
      await User.updateMany(
        { _id: { $in: team.members } },
        { $set: { team: null } }
      );

      await Hackathon.deleteOne({ _id: team._id });

      return res.json({
        success: true,
        message: "team left and dissolved successfully",
      });
    }

    await Hackathon.updateOne(
      { _id: team._id },
      { $pull: { members: user._id } }
    );

    user.team = null;
    await user.save();

    return res.json({ success: true, message: "Team left successfully" });
  } catch (error) {
    return res.json({ success: false, error: error.message });
  }
};
