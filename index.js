const axios = require("axios"
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ message: "Projet Node OK" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Serveur demarre sur le port " + PORT);
});
