const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 API del ERP funcionando");
});

app.get("/productos", (req, res) => {
  res.json([
    { id: 1, nombre: "Arroz", precio: 4.5 },
    { id: 2, nombre: "Azúcar", precio: 3.8 }
  ]);
});

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});