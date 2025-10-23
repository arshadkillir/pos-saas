import express from "express";
import prisma from "../prismaClient.js";
const router = express.Router();

// Queue new sync payload
router.post("/", async (req, res) => {
  const { type, payload } = req.body;
  const sync = await prisma.syncQueue.create({
    data: { type, payload },
  });
  res.json(sync);
});

// View pending syncs
router.get("/", async (req, res) => {
  const pending = await prisma.syncQueue.findMany({ where: { status: "pending" } });
  res.json(pending);
});

export default router;