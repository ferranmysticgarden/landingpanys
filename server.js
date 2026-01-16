require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

app.post("/create-checkout-session", (req, res) => {
  console.log("Botón pulsado correctamente");
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});
