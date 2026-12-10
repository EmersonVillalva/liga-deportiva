import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { FiltroCompeticion } from '../../components/filtro-competicion/filtro-competicion';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { Modal } from '../../components/modal/modal';
import { EquiposService } from '../../services/equipos.service';
import { Equipo } from '../../models/equipo';
import { nombreDeporte } from '../../models/deportes';

@Component({
  imports: [FiltroCompeticion, Tarjeta, Modal],
  selector: 'app-equipos',
  styleUrl: './equipos.css',
  templateUrl: './equipos.html',
})
export class Equipos {
  @ViewChild(Modal) modal!: Modal;

  protected equipos = inject(EquiposService).equipos;
  protected filtro = signal('todos');
  protected seleccionado = signal<Equipo | null>(null);
  protected nombreDeporte = nombreDeporte;

  protected equiposFiltrados = computed(() =>
    this.filtro() === 'todos' ? this.equipos() : this.equipos().filter((e) => e.deporte === this.filtro())
  );

  verDetalle(equipo: Equipo): void {
    this.seleccionado.set(equipo);
    this.modal.abrir();
  }
}
