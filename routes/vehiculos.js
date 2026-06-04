const express = require("express");
const { sql, config } = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {

  const pool = await sql.connect(config);

  const result = await pool.request().query("SELECT * FROM vehiculos");

  let html = "<h1>Vehículos</h1><a href='/logout'>Salir</a><hr>";

  result.recordset.forEach(v => {
    html += `
      <div>
        <h3>${v.marca} ${v.modelo}</h3>
        <p>Año: ${v.anio}</p>
        <p>Precio: ${v.precio_dia}</p>
      </div>
      <hr>
    `;
  });

  res.send(html);
});

module.exports = router;