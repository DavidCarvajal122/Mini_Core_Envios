import { Router } from 'express';
import { EnvioController } from '../controllers/envio.controller.js';

const router = Router();

router.get('/resumen', EnvioController.obtenerResumen);

export default router;
