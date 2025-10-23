// backend/controllers/ordersController.js
import prisma from "../prismaClient.js";

export const createOrder = async (req, res) => {
  try {
    const { outletId, tableId, customerName, items, discount } = req.body;

    const order = await prisma.order.create({
      data: {
        outletId,
        tableId,
        customerName,
        discountAmount: discount || 0,
        status: "OPEN",
        items: {
          create: items.map((i) => ({
            menuItemId: i.menuItemId,
            qty: i.qty,
            price: i.price,
          })),
        },
      },
      include: { items: true },
    });

    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status },
    });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};