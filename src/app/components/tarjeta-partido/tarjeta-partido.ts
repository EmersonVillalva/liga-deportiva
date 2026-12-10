import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Partido, yaSeHaJugado } from '../../models/partido';
import { nombreDeporte } from '../../models/deportes';
import { EquiposService } from '../../services/equipos.service';
import { ArbitrosService } from '../../services/arbitros.service';

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-tarjeta-partido',
  styleUrl: './tarjeta-partido.css',
  templateUrl: './tarjeta-partido.html',
})
export class TarjetaPartido {
  @Input({ required: true }) partido!: Partido;
  @Input() modo: 'lectura' | 'capitan' | 'admin' = 'lectura';
  @Input() miEquipoId: number | null = null;

  @Output() resultadoEnviado = new EventEmitter<{ partido: Partido; resultado: string }>();
  @Output() editar = new EventEmitter<Partido>();

  protected equipos = inject(EquiposService);
  protected arbitros = inject(ArbitrosService);
  protected nombreDeporte = nombreDeporte;

  protected tantosLocal: number | null = null;
  protected tantosVisitante: number | null = null;

  get jugado(): boolean {
    return yaSeHaJugado(this.partido);
  }

  get miResultado(): string | null {
    if (this.miEquipoId === this.partido.localId) return this.partido.resultadoLocal;
    if (this.miEquipoId === this.partido.visitanteId) return this.partido.resultadoVisitante;
    return null;
  }

  get textoEstado(): string {
    if (this.partido.estado === 'finalizado') return 'Finalizado';
    if (this.partido.estado === 'revision') return 'Pendiente de revisión';
    return this.jugado ? 'Sin resultado' : 'Programado';
  }

  get claseEstado(): string {
    if (this.partido.estado === 'finalizado') return 'text-bg-success';
    if (this.partido.estado === 'revision') return 'text-bg-warning';
    return this.jugado ? 'text-bg-info' : 'text-bg-secondary';
  }

  enviarResultado(): void {
    if (this.tantosLocal === null || this.tantosVisitante === null) return;
    const resultado = `${this.tantosLocal}-${this.tantosVisitante}`;
    this.resultadoEnviado.emit({ partido: this.partido, resultado });
  }
}
