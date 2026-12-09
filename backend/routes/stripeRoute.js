
import express from "express";
import {
  createCheckoutSession,
} from "../controllers/stripeController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/create-checkout-session",
  auth,
  createCheckoutSession
);

export default router;
