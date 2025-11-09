import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// Fallback mock data used when DB is unavailable
const MOCK_FLOORS = [
  {
    id: 1,
    name: "Ground Floor",
    tenantId: "demo",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    tables: [
      { id: 1, number: 1, name: "T1", seats: 4, occupied: false },
      { id: 2, number: 2, name: "T2", seats: 4, occupied: true }
    ]
  }
];

// GET /api/floor  -> list floors
router.get("/", async (req, res) => {
  try {
    if (typeof prisma !== "undefined" && prisma && prisma.floor) {
      const floors = await prisma.floor.findMany({ include: { tables: true }, orderBy: { id: "asc" } });
      return res.json({ floors });
    }
    if (typeof MOCK_FLOORS !== "undefined") {
      return res.json({ floors: MOCK_FLOORS });
    }
    return res.status(500).json({ error: "No data source for floors" });
  } catch (err) {
    console.error("Error loading floors:", err?.message ?? err);
    if (err?.code === "P1001" && typeof MOCK_FLOORS !== "undefined") {
      return res.json({ floors: MOCK_FLOORS });
    }
    return res.status(500).json({ error: "Failed to load floors" });
  }
});

// GET /api/floor/:id  -> single floor (numeric id only)
router.get('/:id(\\d+)', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid id" });

  try {
    if (typeof prisma !== "undefined" && prisma && prisma.floor) {
      const floor = await prisma.floor.findUnique({ where: { id }, include: { tables: true } });
      if (!floor) return res.status(404).json({ error: "Floor not found" });
      return res.json(floor);
    }
    if (typeof MOCK_FLOORS !== "undefined") {
      const mock = MOCK_FLOORS.find(f => f.id === id);
      if (mock) return res.json(mock);
      return res.status(404).json({ error: "Floor not found (mock)" });
    }
    return res.status(500).json({ error: "No data source for floor" });
  } catch (err) {
    console.error("Error loading floor:", err?.message ?? err);
    if (err?.code === "P1001" && typeof MOCK_FLOORS !== "undefined") {
      const mock = MOCK_FLOORS.find(f => f.id === id);
      if (mock) return res.json(mock);
    }
    return res.status(500).json({ error: "Failed to load floor" });
  }
});

export default router;
