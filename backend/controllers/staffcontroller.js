// backend/controllers/staffController.js
import prisma from "../prismaClient.js";

export const getStaff = async (req, res) => {
  try {
    const { outletId } = req.query;
    const staff = await prisma.user.findMany({ where: { outletId } });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};