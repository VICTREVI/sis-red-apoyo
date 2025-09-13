// routes/users.js
import express from "express";
import { prisma } from "../server.js";

const router = express.Router();

// Listar todos los usuarios
router.get("/", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

export default router;
