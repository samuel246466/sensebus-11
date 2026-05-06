import express from "express";
import voiceController from "./controllers/voiceController.js";
import audioRoutes from "./routes/audioRoutes.js";

const app = express(); // PRIMEIRO cria o app

app.use(express.json());

// depois registra rotas
app.use("/api/v1/audio", audioRoutes);

app.post("/api/v1/interpretar", voiceController);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});