const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'mysql',
  user: 'root',
  password: 'root',
  database: 'superpet'
});

conexion.connect((err) => {
  if (err) {
    console.log("❌ Error conexión:", err);
  } else {
    console.log("✅ MySQL conectado");
  }
});

module.exports = conexion;