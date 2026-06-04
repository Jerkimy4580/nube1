const express = require("express");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/auth");
const vehiculosRoutes = require("./routes/vehiculos");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: "clave",
  resave: false,
  saveUninitialized: false
}));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/index.html"));
});

app.use("/", authRoutes);
app.use("/vehiculos", vehiculosRoutes);

app.listen(3000, () => {
  console.log("Servidor OK");
});