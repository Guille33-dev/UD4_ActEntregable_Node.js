const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Biblioteca - Actividad 1",
    endpoints: ["/authors", "/books", "/members"]
  });
});

app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);
app.use("/members", memberRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({
    error: "Error interno del servidor",
    details: err.message
  });
});

const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/act1_mongo";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Conectado a MongoDB");
  })
  .catch((error) => {
    console.error("Error conectando a MongoDB:", error.message);
  });

module.exports = app;
