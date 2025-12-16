import express from "express";
import { registerUser, loginUser, addEventByRegNo } from "../controllers/userController.js";
import { getUsersByEvent, adminAddUserToEvent, adminRemoveUserFromEvent} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);   
// Protected routes
router.post("/join", protect, addEventByRegNo);
router.get("/event-users/:event", protect, adminOnly, getUsersByEvent); 
router.get("/event-users", protect, adminOnly, getUsersByEvent); // also support query param
router.post("/admin/add-event", protect, adminOnly, adminAddUserToEvent);
router.post("/admin/remove-event", protect, adminOnly, adminRemoveUserFromEvent);

export default router;