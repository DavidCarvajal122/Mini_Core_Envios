import { EnvioModel } from '../models/envio.model.js';

function fechaValida(fecha) {
  return /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}

export class EnvioController {
  static obtenerResumen(req, res) {
    try {
      const { fechaInicio, fechaFin } = req.query;

      if (!fechaInicio || !fechaFin) {
        return res.status(400).json({
          mensaje: 'Debe enviar fechaInicio y fechaFin.'
        });
      }

      if (!fechaValida(fechaInicio) || !fechaValida(fechaFin)) {
        return res.status(400).json({
          mensaje: 'Las fechas deben tener el formato YYYY-MM-DD.'
        });
      }

      if (fechaInicio > fechaFin) {
        return res.status(400).json({
          mensaje: 'La fecha de inicio no puede ser posterior a la fecha fin.'
        });
      }

      const resultados = EnvioModel.obtenerResumen(
        fechaInicio,
        fechaFin
      );

      return res.json({
        fechaInicio,
        fechaFin,
        resultados
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        mensaje: 'No se pudo calcular el resumen de envíos.'
      });
    }
  }
}
