export interface ZonaResumen {
  nombre: string;
  tarifaPorKg: number;
  cantidadEnvios: number;
  totalKg: number;
  subtotal: number;
}

export interface ResumenEnvio {
  idRepartidor: number;
  repartidor: string;
  cantidadEnvios: number;
  totalKg: number;
  zonas: ZonaResumen[];
  costoTotal: number;
}

export interface RespuestaResumen {
  fechaInicio: string;
  fechaFin: string;
  resultados: ResumenEnvio[];
}
