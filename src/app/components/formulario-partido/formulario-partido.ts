import { Component, EventEmitter, inject, Input, OnChanges, Output, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DatosPartido, Partido } from '../../models/partido';
import { DEPORTES } from '../../models/deportes';
import { EquiposService } from '../../services/equipos.service';
import { ArbitrosService } from '../../services/arbitros.service';

@Component({
  imports: [FormsModule],
  selector: 'app-formulario-partido',
  styleUrl: './formulario-partido.css',
  templateUrl: './formulario-partido.html',
})
export class FormularioPartido implements OnChanges {
  @Input() partido: Partido | null = null;

  @Output() guardar = new EventEmitter<DatosPartido>();
  @Output() cancelar = new EventEmitter<void>();

  protected equipos = inject(EquiposService).equipos;
  protected arbitros = inject(ArbitrosService).arbitros;
  protected deportes = DEPORTES;
  protected error = signal('');

  protected datos: DatosPartido = this.vacio();

  ngOnChanges(): void {
    this.error.set('');
    this.datos = this.partido
      ? {
          deporte: this.partido.deporte,
          jornada: this.partido.jornada,
          localId: this.partido.localId,
          visitanteId: this.partido.visitanteId,
          arbitroId: this.partido.arbitroId,
          fecha: this.partido.fecha,
          ubicacion: this.partido.ubicacion,
          resultado: this.partido.resultado ?? '',
        }
      : this.vacio();
  }

  equiposDelDeporte() {
    return this.equipos().filter((e) => e.deporte === this.datos.deporte);
  }

  arbitrosDelDeporte() {
    return this.arbitros().filter((a) => a.deporte === this.datos.deporte);
  }

  cambiarDeporte(): void {
    this.datos.localId = null;
    this.datos.visitanteId = null;
    this.datos.arbitroId = null;
  }

  enviar(formulario: NgForm): void {
    this.error.set('');
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    if (this.datos.localId === this.datos.visitanteId) {
      this.error.set('El equipo local y el visitante tienen que ser distintos.');
      return;
    }
    if (this.datos.resultado && !/^\d+-\d+$/.test(this.datos.resultado)) {
      this.error.set('El resultado debe tener el formato 2-1.');
      return;
    }
    this.guardar.emit({ ...this.datos });
  }

  private vacio(): DatosPartido {
    return {
      deporte: 'futbol',
      jornada: 1,
      localId: null,
      visitanteId: null,
      arbitroId: null,
      fecha: '',
      ubicacion: 'Instalaciones del instituto',
      resultado: '',
    };
  }
}
