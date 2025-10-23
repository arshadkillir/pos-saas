import express from "express";
import prisma from "../prismaClient.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const outlets = await prisma.outlet.findMany({ include: { users: true } });
  res.json(outlets);
});

router.post("/", async (req, res) => {
  const { name, address, phone, tenantId } = req.body;
  const outlet = await prisma.outlet.create({
    data: { name, address, phone, tenantId },
  });
  res.json(outlet);
});

export default router;