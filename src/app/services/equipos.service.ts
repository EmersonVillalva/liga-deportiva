import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Equipo } from '../models/equipo';

@Service()
export class EquiposService {
  private http = inject(HttpClient);
  private cargado = false;

  readonly equipos = signal<Equipo[]>([]);

  cargar(): void {
    if (this.cargado) return;
    this.cargado = true;
    this.http.get<Equipo[]>('/api/equipos').subscribe({
      next: (equipos) => this.equipos.set(equipos),
      error: () => (this.cargado = false),
    });
  }

  nombre(id: number | null): string {
    return this.equipos().find((e) => e.id === id)?.nombre ?? '—';
  }
}
