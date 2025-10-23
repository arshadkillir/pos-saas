import express from "express";
import prisma from "../prismaClient.js";
const router = express.Router();

// Get all orders
router.get("/", async (req, res) => {
  const orders = await prisma.order.findMany({
    include: { items: { include: { menuItem: true } } },
  });
  res.json(orders);
});

// Create new order
router.post("/", async (req, res) => {
  const { customerName, customerPhone, outletId, items, discountAmount } = req.body;
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0) - discountAmount;

  const order = await prisma.order.create({
    data: {
      customerName,
      customerPhone,
      outletId,
      totalAmount: total,
      discountAmount,
      items: {
        create: items.map((i) => ({
          menuItemId: i.menuItemId,
          qty: i.qty,
          price: i.price,
        })),
      },
    },
  });

  res.json(order);
});

// Update status (e.g. completed, cancelled)
router.put("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const order = await prisma.order.update({
    where: { id: Number(id) },
    data: { status },
  });
  res.json(order);
});

export default router;