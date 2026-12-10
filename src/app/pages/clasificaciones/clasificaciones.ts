import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FiltroCompeticion } from '../../components/filtro-competicion/filtro-competicion';
import { PartidosService } from '../../services/partidos.service';
import { FilaClasificacion } from '../../models/partido';

@Component({
  imports: [FiltroCompeticion],
  selector: 'app-clasificaciones',
  styleUrl: './clasificaciones.css',
  templateUrl: './clasificaciones.html',
})
export class Clasificaciones implements OnInit {
  private partidosService = inject(PartidosService);

  protected filas = signal<FilaClasificacion[]>([]);
  protected filtro = signal('todos');
  protected cargando = signal(true);

  protected filasFiltradas = computed(() =>
    this.filtro() === 'todos' ? this.filas() : this.filas().filter((f) => f.deporte === this.filtro())
  );

  ngOnInit(): void {
    this.partidosService.getClasificaciones().subscribe({
      next: (filas) => {
        this.filas.set(filas);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }
}
