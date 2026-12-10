import { Component, computed, inject, OnInit, signal, ViewChild } from '@angular/core';
import { Buscador } from '../../components/buscador/buscador';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { Modal } from '../../components/modal/modal';
import { JugadoresService } from '../../services/jugadores.service';
import { EquiposService } from '../../services/equipos.service';
import { Jugador } from '../../models/jugador';
import { nombreDeporte } from '../../models/deportes';

@Component({
  imports: [Buscador, Tarjeta, Modal],
  selector: 'app-jugadores',
  styleUrl: './jugadores.css',
  templateUrl: './jugadores.html',
})
export class Jugadores implements OnInit {
  private jugadoresService = inject(JugadoresService);
  protected equipos = inject(EquiposService);

  @ViewChild(Modal) modal!: Modal;

  protected jugadores = signal<Jugador[]>([]);
  protected busqueda = signal('');
  protected seleccionado = signal<Jugador | null>(null);
  protected nombreDeporte = nombreDeporte;

  protected jugadoresFiltrados = computed(() =>
    this.jugadores().filter((j) => j.nombre.toLowerCase().includes(this.busqueda().toLowerCase()))
  );

  ngOnInit(): void {
    this.jugadoresService.getJugadores().subscribe((jugadores) => this.jugadores.set(jugadores));
  }

  verFicha(jugador: Jugador): void {
    this.seleccionado.set(jugador);
    this.modal.abrir();
  }
}
