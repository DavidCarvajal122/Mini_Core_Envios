import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { finalize } from 'rxjs';
import { ResumenEnvio } from './models/resumen-envio';
import { EnvioService } from './services/envio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);
  private readonly envioService = inject(EnvioService);

  resultados: ResumenEnvio[] = [];
  cargando = false;
  mensajeError = '';
  consultaRealizada = false;

  readonly formulario = this.fb.nonNullable.group({
    fechaInicio: ['2025-05-01', Validators.required],
    fechaFin: ['2025-05-31', Validators.required]
  });

  buscar(): void {
    this.mensajeError = '';
    this.consultaRealizada = true;

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { fechaInicio, fechaFin } = this.formulario.getRawValue();

    if (fechaInicio > fechaFin) {
      this.mensajeError =
        'La fecha de inicio no puede ser posterior a la fecha fin.';
      return;
    }

    this.cargando = true;

    this.envioService
      .obtenerResumen(fechaInicio, fechaFin)
      .pipe(finalize(() => (this.cargando = false)))
      .subscribe({
        next: (respuesta) => {
          this.resultados = respuesta.resultados;
        },
        error: (error) => {
          this.resultados = [];
          this.mensajeError =
            error.error?.mensaje ??
            'No fue posible conectarse con el servidor.';
        }
      });
  }
}
