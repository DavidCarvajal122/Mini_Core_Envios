import db from '../config/database.js';

export class EnvioModel {
  static obtenerResumen(fechaInicio, fechaFin) {
    const filas = db.prepare(`
      SELECT
        r.id_repartidor,
        r.nombre AS repartidor,
        e.id_envio,
        e.peso_kg,
        z.nombre_zona,
        z.tarifa_por_kg,
        ROUND(e.peso_kg * z.tarifa_por_kg, 2) AS costo_envio
      FROM repartidores r
      LEFT JOIN envios e
        ON e.id_repartidor = r.id_repartidor
        AND e.fecha_envio BETWEEN ? AND ?
      LEFT JOIN zonas z
        ON z.id_zona = e.id_zona
      ORDER BY r.nombre, z.nombre_zona
    `).all(fechaInicio, fechaFin);

    const resumen = new Map();

    for (const fila of filas) {
      if (!resumen.has(fila.id_repartidor)) {
        resumen.set(fila.id_repartidor, {
          idRepartidor: fila.id_repartidor,
          repartidor: fila.repartidor,
          cantidadEnvios: 0,
          totalKg: 0,
          zonas: new Map(),
          costoTotal: 0
        });
      }

      const item = resumen.get(fila.id_repartidor);

      if (fila.id_envio !== null) {
        item.cantidadEnvios += 1;
        item.totalKg += Number(fila.peso_kg);
        item.costoTotal += Number(fila.costo_envio);

        const claveZona = fila.nombre_zona;

        if (!item.zonas.has(claveZona)) {
          item.zonas.set(claveZona, {
            nombre: fila.nombre_zona,
            tarifaPorKg: Number(fila.tarifa_por_kg),
            cantidadEnvios: 0,
            totalKg: 0,
            subtotal: 0
          });
        }

        const zona = item.zonas.get(claveZona);
        zona.cantidadEnvios += 1;
        zona.totalKg += Number(fila.peso_kg);
        zona.subtotal += Number(fila.costo_envio);
      }
    }

    return Array.from(resumen.values()).map((item) => ({
      ...item,
      totalKg: Number(item.totalKg.toFixed(2)),
      costoTotal: Number(item.costoTotal.toFixed(2)),
      zonas: Array.from(item.zonas.values()).map((zona) => ({
        ...zona,
        totalKg: Number(zona.totalKg.toFixed(2)),
        subtotal: Number(zona.subtotal.toFixed(2))
      }))
    }));
  }
}
