const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/database');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB();

// Rutas
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/areas', require('./src/routes/areaRoutes'));
app.use('/api/trabajadores', require('./src/routes/trabajadorRoutes'));
app.use('/api/campanas', require('./src/routes/campanaRoutes'));
app.use('/api/asistencias', require('./src/routes/asistenciaRoutes'));

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
