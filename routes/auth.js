const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const { sql, config } = require("../config/db");

const router = express.Router();

router.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/login.html"));
});

router.get("/registro", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/registro.html"));
});

router.post("/registro", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const pool = await sql.connect(config);

    await pool.request()
      .input("nombre", sql.VarChar, nombre)
      .input("email", sql.VarChar, email)
      .input("password", sql.VarChar, hash)
      .query(`
        INSERT INTO usuarios(nombre,email,password)
        VALUES(@nombre,@email,@password)
      `);

    res.redirect("/login");

  } catch (err) {
    res.send(err.message);
  }
});

router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const pool = await sql.connect(config);

    const result = await pool.request()
      .input("email", sql.VarChar, email)
      .query(`
        SELECT * FROM usuarios
        WHERE email=@email
      `);

    if (result.recordset.length === 0) {
      return res.send("Usuario no encontrado");
    }

    const usuario = result.recordset[0];

    const ok = await bcrypt.compare(password, usuario.password);

    if (!ok) {
      return res.send("Contraseña incorrecta");
    }

    req.session.usuario = usuario.id;

    res.redirect("/vehiculos");

  } catch (err) {
    res.send(err.message);
  }
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

module.exports = router;