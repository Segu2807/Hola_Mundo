import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("¡Hola Mundo desde el backend con Node.js y Docker!");
});

// ✅ Escucha en todas las interfaces
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
