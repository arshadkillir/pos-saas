// backend/controllers/inventoryController.js
import prisma from "../prismaClient.js";

export const getInventory = async (req, res) => {
  try {
    const items = await prisma.inventoryItem.findMany();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateStock = async (req, res) => {
  try {
    const { id, qty } = req.body;
    const item = await prisma.inventoryItem.update({
      where: { id: parseInt(id) },
      data: { qtyOnHand: qty },
    });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};