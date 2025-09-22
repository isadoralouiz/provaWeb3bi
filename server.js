import express from "express";
import authRoutes from "./routes/auth.routes.js"
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import sampleData from "./utils/db.js"
const app = express();
app.use(express.json());

//Rotas de autenticação
app.use("/auth", authRoutes);

//Porta
const PORT = 3987;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const express = require("express");
const cors = require("cors");

app.use(cors({
    origin: "http://127.0.0.1:5500"
  }));
  app.use(express.json());

app.use(express.json()); 
app.use('/dados', sampleData); 
app.listen(PORT, () => {
    console.log("Servidor rodando em localhost:3000");
});