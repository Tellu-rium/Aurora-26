import express from "express";
import {
  approveRequest,
  checkLeader,
  createTeam,
  createTeamDev,
  getUserTeam,
  joinTeam,
  joinTeamById,
  leaveTeam,
  rejectRequest,
  removeMember,
  teamList,
  teamRequest,
  toggleVisibility,
  updateDescription,
} from "../controllers/hackathon.controller.js";

const hackathonRouter = express.Router();

hackathonRouter.post("/create", createTeam);
hackathonRouter.post("/create-dev", createTeamDev); //testing
hackathonRouter.post("/join-request", teamRequest);
hackathonRouter.post("/join-team", joinTeam);
// Join by team code (TEAM-XXXXXX)
hackathonRouter.post("/join-team-by-id", joinTeamById);
hackathonRouter.get("/list", teamList);
hackathonRouter.get("/user-team", getUserTeam);
hackathonRouter.post("/check-leader", checkLeader);
hackathonRouter.post("/toggle-visibility", toggleVisibility);
hackathonRouter.post("/approve-request", approveRequest);
hackathonRouter.post("/reject-request", rejectRequest);
hackathonRouter.post("/update-description", updateDescription);
hackathonRouter.post("/remove-member", removeMember);
hackathonRouter.post("/leave", leaveTeam);

export default hackathonRouter;
