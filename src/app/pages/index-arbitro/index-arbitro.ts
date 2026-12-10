import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TarjetaPartido } from '../../components/tarjeta-partido/tarjeta-partido';
import { AuthService } from '../../services/auth.service';
import { PartidosService } from '../../services/partidos.service';
import { Partido, yaSeHaJugado } from '../../models/partido';

@Component({
  imports: [TarjetaPartido],
  selector: 'app-index-arbitro',
  styleUrl: './index-arbitro.css',
  templateUrl: './index-arbitro.html',
})
export class IndexArbitro implements OnInit {
  private partidosService = inject(PartidosService);
  protected usuario = inject(AuthService).usuario;

  protected partidos = signal<Partido[]>([]);
  protected cargando = signal(true);

  protected proximos = computed(() =>
    this.partidos().filter((p) => !yaSeHaJugado(p)).sort((a, b) => a.fecha.localeCompare(b.fecha))
  );
  protected arbitrados = computed(() =>
    this.partidos().filter((p) => yaSeHaJugado(p)).sort((a, b) => b.fecha.localeCompare(a.fecha))
  );

  ngOnInit(): void {
    this.partidosService.getPartidos({ arbitroId: this.usuario()?.arbitroId }).subscribe({
      next: (partidos) => {
        this.partidos.set(partidos);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }
}
