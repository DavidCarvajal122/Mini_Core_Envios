import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RespuestaResumen } from '../models/resumen-envio';

@Injectable({
  providedIn: 'root'
})
export class EnvioService {
  private readonly http = inject(HttpClient);

  //private readonly apiUrl = 'http://localhost:3000/api/envios';

  private readonly apiUrl =
  'https://mini-core-envios-api.onrender.com/api/envios';

  obtenerResumen(
    fechaInicio: string,
    fechaFin: string
  ): Observable<RespuestaResumen> {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);

    return this.http.get<RespuestaResumen>(
      `${this.apiUrl}/resumen`,
      { params }
    );
  }
}
