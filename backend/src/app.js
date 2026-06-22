import express from 'express';
import cors from 'cors';
import './config/database.js';
import envioRoutes from './routes/envio.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/salud', (_req, res) => {
  res.json({ mensaje: 'API funcionando correctamente' });
});

app.use('/api/envios', envioRoutes);

app.use((_req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada.' });
});

export default app;
