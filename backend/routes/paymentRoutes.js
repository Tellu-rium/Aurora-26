import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  checkout,
  createPayUPayment,
  payuSuccess
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/checkout", protect, checkout);
router.post("/payu/create", protect, createPayUPayment);
router.post("/payu/success", payuSuccess);

export default router;
