const express = require('express');
const router = express.Router();
const db = require('./db');

// REGISTRO
router.post('/registro', (req, res) => {
  const { nombre, email, password } = req.body;

  const sql = "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)";

  db.query(sql, [nombre, email, password], (err, result) => {
    if (err) {
      console.log("ERROR:", err);
      return res.json({ mensaje: "Error al registrar" });
    }

    res.json({ mensaje: "Usuario registrado correctamente" });
  });
});

// LOGIN
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.json({ mensaje: "Error en servidor" });
    }

    if (results.length > 0) {
      res.json({ mensaje: "Login correcto", token: "123456" });
    } else {
      res.json({ mensaje: "Datos incorrectos" });
    }
  });
});

// PRODUCTOS
router.get('/productos', (req, res) => {
  res.json([
    { id: 1, nombre: "Croquetas Perro", precio: 80 },
    { id: 2, nombre: "Juguete Mascota", precio: 25 },
    { id: 3, nombre: "Comida Gato", precio: 60 }
  ]);
});

module.exports = router; // 🔥 ESTO ES LO MÁS IMPORTANTE