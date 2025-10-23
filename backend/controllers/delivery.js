// backend/controllers/deliveryController.js
import prisma from "../prismaClient.js";

export const getCustomerHistory = async (req, res) => {
  try {
    const { phone } = req.query;
    const customer = await prisma.order.findMany({
      where: { customerPhone: phone },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};