
import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import dns from "node:dns";
import cors from "cors";
import cookieParser from "cookie-parser";

import { stripeWebhook } from "./controllers/stripeController.js";

import authRoutes from "./routes/authRoute.js";
import productRoutes from "./routes/productRoute.js";
import orderRoutes from "./routes/orderRoute.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import chatRoutes from "./routes/chatRoute.js";
import offerRoutes from "./routes/offers.js";
import seedRoutes from "./routes/seedRoutes.js";
import stripeRoutes from "./routes/stripeRoute.js";

const app = express();
const PORT = process.env.PORT || 5000;

dns.setServers(["8.8.8.8"]);

console.log("DNS:", dns.getServers());

// CORS
const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization",
  credentials: true,
};

app.use(cors(corsOptions));

// Stripe webhook - express.json()-dan ƏVVƏL olmalıdır
app.post(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

// Digər middleware-lər
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/offers", offerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/seed", seedRoutes);
app.use("/api/stripe", stripeRoutes);

app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  next();
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
