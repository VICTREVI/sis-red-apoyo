// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

// Rutas
import authRoutes from "./routes/auth.js";
import requestRoutes from "./routes/requests.js";
import userRoutes from "./routes/users.js";

// Configuración de variables de entorno
dotenv.config();

// Inicializar Express y Prisma
const app = express();
const prisma = new PrismaClient();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/users", userRoutes);

// Ruta principal de prueba
app.get("/", (req, res) => {
  res.send("API Red de Apoyo funcionando 🚀");
});

// Levantar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));

// Exportar app y prisma para rutas y testing
export { app, prisma };

