import express from "express";
import { registerUser, loginUser, addEventByRegNo, getUserByToken, removeWorkshopByRegNo } from "../controllers/userController.js";
import { getUsersByEvent, adminAddUserToEvent, adminRemoveUserFromEvent, getAllUsers, adminTogglePayment } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import { forgotPassword, resetPassword, sendEmailOtp, verifyEmailOtp } from "../controllers/mailController.js";
import { checkUserEventStatus } from "../controllers/eventStatusController.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);   
// Allow frontend to POST a token and receive user details (no auth middleware required)
router.post("/me-by-token", getUserByToken);
// Protected routes
router.post("/join", protect, addEventByRegNo);
router.get("/event-status/:userId", protect, checkUserEventStatus); // Check user's event eligibility
router.get("/admin/users", protect, adminOnly, getAllUsers);
router.get("/event-users/:event", protect, adminOnly, getUsersByEvent); 
router.get("/event-users", protect, adminOnly, getUsersByEvent); // also support query param
router.post("/admin/add-event", protect, adminOnly, adminAddUserToEvent);
router.post("/admin/remove-event", protect, adminOnly, adminRemoveUserFromEvent);
router.post("/admin/toggle-payment", protect, adminOnly, adminTogglePayment);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/send-otp", protect, sendEmailOtp);
router.post("/verify-otp", protect, verifyEmailOtp);
router.post("/unregister-workshop", protect, removeWorkshopByRegNo);


export default router;