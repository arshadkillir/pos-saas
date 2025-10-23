import express from "express";
import prisma from "../prismaClient.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const items = await prisma.inventoryItem.findMany();
  res.json(items);
});

router.post("/", async (req, res) => {
  const { name, sku, qtyOnHand, minLevel, unit, tenantId } = req.body;
  const item = await prisma.inventoryItem.create({
    data: { name, sku, qtyOnHand, minLevel, unit, tenantId },
  });
  res.json(item);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const updated = await prisma.inventoryItem.update({ where: { id: Number(id) }, data });
  res.json(updated);
});

export default router;