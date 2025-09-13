// routes/requests.js
import express from "express";
import { prisma } from "../server.js";

const router = express.Router();

// Crear solicitud
router.post("/", async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    const request = await prisma.request.create({
      data: { title, description, userId },
    });
    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Error al crear la solicitud" });
  }
});

// Listar solicitudes
router.get("/", async (req, res) => {
  try {
    const requests = await prisma.request.findMany({
      include: { user: true },
    });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener solicitudes" });
  }
});

export default router;
