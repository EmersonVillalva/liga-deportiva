import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Arbitro } from '../models/arbitro';

@Service()
export class ArbitrosService {
  private http = inject(HttpClient);
  private cargado = false;

  readonly arbitros = signal<Arbitro[]>([]);

  cargar(): void {
    if (this.cargado) return;
    this.cargado = true;
    this.http.get<Arbitro[]>('/api/arbitros').subscribe({
      next: (arbitros) => this.arbitros.set(arbitros),
      error: () => (this.cargado = false),
    });
  }

  nombre(id: number | null): string {
    return this.arbitros().find((a) => a.id === id)?.nombre ?? '—';
  }
}
