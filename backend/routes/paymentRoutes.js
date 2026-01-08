import express from 'express';
// Note the curly braces for named exports and the mandatory .js extension
import { initiatePayment, paymentCallback } from '../controllers/paymentController.js';

const router = express.Router();

router.post('/initiate', initiatePayment);
router.post('/callback', paymentCallback);

export default router;