import { calculatePayment } from "../utils/paymentLogic.js";
import crypto from "crypto";
import Transaction from "../models/Transaction.js";
import User from "../models/user.js";

export const checkout = async (req, res) => {
  try {
    const { events } = req.body;
    const user = req.user;

    if (!events || events.length === 0) {
      return res.status(400).json({ message: "No events selected" });
    }

    const result = calculatePayment(events, user);

    return res.status(200).json({
      paymentRequired: result.paymentRequired,
      amount: result.amount,
      unlockEvents: result.unlockEvents
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout failed" });
  }
};

export const createPayUPayment = async (req, res) => {
  const { amount, firstname, email, phone } = req.body;

  const txnid = Date.now().toString();

  const hashString = `${process.env.PAYU_KEY}|${txnid}|${amount}|Aurora Events|${firstname}|${email}|||||||||||${process.env.PAYU_SALT}`;

  const hash = crypto
    .createHash("sha512")
    .update(hashString)
    .digest("hex");

  res.json({
    key: process.env.PAYU_KEY,
    txnid,
    amount,
    productinfo: "Aurora Events",
    firstname,
    email,
    phone,
    surl: "http://localhost:5000/api/payment/payu/success",
    furl: "http://localhost:5000/api/payment/payu/fail",
    hash
  });
};
export const payuSuccess = async (req, res) => {
    try {
      const { txnid, amount, email, productinfo } = req.body;
  
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ message: "User not found" });
  
      let events = [];
      if (productinfo === "Aurora Events") {
        if (amount >= 500) events = ["workshop1","workshop2","workshop3","workshop4","workshop5","workshop6","speaker"];
        if (amount >= 200 && amount < 500) events = ["speaker"];
        if (amount >= 300 && amount < 500) events = ["ctf"];
      }
  
      const transaction = await Transaction.create({
        user: user._id,
        txnid,
        amount,
        status: "SUCCESS",
        events
      });
  
      events.forEach(evt => user[evt] = true);
      await user.save();
  
      // Return JSON for Postman testing
      res.status(200).json({
        message: "Payment successful",
        transaction,
        updatedUser: user
      });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Payment success handling failed" });
    }
  };
  