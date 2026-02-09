require("dotenv").config();
const express = require("express");
const cors = require("cors");

require("./db");

const authRoutes = require("./routes/auth.routes");
const tasksRoutes = require("./routes/tasks.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, status: "UP" });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

app.use(errorHandler);

const port = process.env.PORT || 4000;
app.listen(port, () =>
  console.log(`API corriendo en http://localhost:${port}`)
);
