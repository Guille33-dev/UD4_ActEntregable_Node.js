const express = require("express");
const dotenv = require("dotenv");
const { connectDB } = require("./db");
const { errorHandler } = require("./middlewares/errorHandler");

const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "API Biblioteca - Actividad 1",
    endpoints: ["/authors", "/books", "/members"]
  });
});

app.use("/authors", authorRoutes);
app.use("/books", bookRoutes);
app.use("/members", memberRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor arrancado en puerto ${PORT}`);
  });
});
