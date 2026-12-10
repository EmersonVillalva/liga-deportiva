import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { TarjetaPartido } from '../../components/tarjeta-partido/tarjeta-partido';
import { AuthService } from '../../services/auth.service';
import { PartidosService } from '../../services/partidos.service';
import { EquiposService } from '../../services/equipos.service';
import { ToastService } from '../../services/toast.service';
import { Partido, yaSeHaJugado } from '../../models/partido';

@Component({
  imports: [TarjetaPartido],
  selector: 'app-index-capitan',
  styleUrl: './index-capitan.css',
  templateUrl: './index-capitan.html',
})
export class IndexCapitan implements OnInit {
  private partidosService = inject(PartidosService);
  private toast = inject(ToastService);
  protected usuario = inject(AuthService).usuario;
  protected equipos = inject(EquiposService);

  protected partidos = signal<Partido[]>([]);
  protected cargando = signal(true);

  protected pendientes = computed(() =>
    this.partidos()
      .filter((p) => yaSeHaJugado(p) && p.estado !== 'finalizado')
      .sort((a, b) => a.fecha.localeCompare(b.fecha))
  );
  protected proximos = computed(() =>
    this.partidos().filter((p) => !yaSeHaJugado(p)).sort((a, b) => a.fecha.localeCompare(b.fecha))
  );
  protected finalizados = computed(() =>
    this.partidos().filter((p) => p.estado === 'finalizado').sort((a, b) => b.fecha.localeCompare(a.fecha))
  );

  ngOnInit(): void {
    this.partidosService.getPartidos({ equipoId: this.usuario()?.equipoId }).subscribe({
      next: (partidos) => {
        this.partidos.set(partidos);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  enviarResultado(evento: { partido: Partido; resultado: string }): void {
    const equipoId = this.usuario()?.equipoId ?? null;
    this.partidosService.enviarResultado(evento.partido.id, evento.resultado, equipoId).subscribe({
      next: (actualizado) => {
        this.partidos.update((lista) => lista.map((p) => (p.id === actualizado.id ? actualizado : p)));

        if (actualizado.estado === 'finalizado') {
          this.toast.mostrar('Resultado confirmado: coincide con el del otro capitán');
        } else if (actualizado.estado === 'revision') {
          this.toast.mostrar('Los resultados no coinciden. Lo revisará un administrador', 'warning');
        } else {
          this.toast.mostrar('Resultado guardado. Falta que lo confirme el otro capitán', 'info');
        }
      },
      error: (err: HttpErrorResponse) => {
        this.toast.mostrar(err.error?.mensaje ?? 'No se ha podido guardar el resultado', 'danger');
      },
    });
  }
}
