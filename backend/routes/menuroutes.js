import express from "express";
import prisma from "../prismaClient.js";
const router = express.Router();

// Get all menu items
router.get("/", async (req, res) => {
  const items = await prisma.menuItem.findMany();
  res.json(items);
});

// Create menu item
router.post("/", async (req, res) => {
  const { name, category, price, taxRate, tenantId, outletId } = req.body;
  const item = await prisma.menuItem.create({
    data: { name, category, price, taxRate, tenantId, outletId },
  });
  res.json(item);
});

// Update menu item
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const updated = await prisma.menuItem.update({ where: { id: Number(id) }, data });
  res.json(updated);
});

// Delete menu item
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await prisma.menuItem.delete({ where: { id: Number(id) } });
  res.json({ success: true });
});

export default router;