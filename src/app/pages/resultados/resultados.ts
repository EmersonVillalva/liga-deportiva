import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FiltroCompeticion } from '../../components/filtro-competicion/filtro-competicion';
import { PartidosService } from '../../services/partidos.service';
import { EquiposService } from '../../services/equipos.service';
import { Partido } from '../../models/partido';
import { nombreDeporte } from '../../models/deportes';

@Component({
  imports: [FiltroCompeticion],
  selector: 'app-resultados',
  styleUrl: './resultados.css',
  templateUrl: './resultados.html',
})
export class Resultados implements OnInit {
  private partidosService = inject(PartidosService);
  protected equipos = inject(EquiposService);

  protected partidos = signal<Partido[]>([]);
  protected filtro = signal('todos');
  protected cargando = signal(true);
  protected error = signal('');
  protected nombreDeporte = nombreDeporte;

  protected filtrados = computed(() =>
    this.partidos()
      .filter((p) => this.filtro() === 'todos' || p.deporte === this.filtro())
      .sort((a, b) => a.fecha.localeCompare(b.fecha))
  );

  ngOnInit(): void {
    this.partidosService.getPartidos({ estado: 'finalizado' }).subscribe({
      next: (partidos) => {
        this.partidos.set(partidos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar los resultados. Inténtalo más tarde.');
        this.cargando.set(false);
      },
    });
  }
}
