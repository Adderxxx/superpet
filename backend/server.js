const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// 👇 IMPORTACIÓN SEGURA
const rutas = require('./routes');

if (typeof rutas !== 'function') {
  console.log("❌ ERROR: routes no es función:", rutas);
  process.exit(1);
}

app.use('/api', rutas);

app.get('/', (req, res) => {
  res.send("🚀 API SuperPet funcionando correctamente");
});

app.listen(3000, () => {
  console.log("🔥 NUEVO SERVER FUNCIONANDO");
});