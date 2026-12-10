import { Service, signal } from '@angular/core';

export interface Aviso {
  texto: string;
  tipo: 'success' | 'danger' | 'warning' | 'info';
  id: number;
}

@Service()
export class ToastService {
  readonly aviso = signal<Aviso | null>(null);

  mostrar(texto: string, tipo: Aviso['tipo'] = 'success'): void {
    this.aviso.set({ texto, tipo, id: Date.now() });
  }
}
