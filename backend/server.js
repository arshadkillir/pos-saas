import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import authRoutes from "./routes/authRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import outletRoutes from "./routes/outletRoutes.js";
import syncRoutes from "./routes/syncRoutes.js";
import prisma from "./prismaClient.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "POS SaaS Backend API running 🚀" });
});

// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes (public)
app.use("/api/auth", authRoutes);

// Routes (protected)
app.use("/api/menu", authenticateToken, menuRoutes);
app.use("/api/orders", authenticateToken, orderRoutes);
app.use("/api/inventory", authenticateToken, inventoryRoutes);
app.use("/api/outlets", authenticateToken, outletRoutes);
app.use("/api/sync", authenticateToken, syncRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, async () => {
  console.log(✅ Server running on port ${PORT});
  try {
    await prisma.$connect();
    console.log("🗄  Database connected successfully");
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  }
});