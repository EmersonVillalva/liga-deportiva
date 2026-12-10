import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { Buscador } from '../../components/buscador/buscador';
import { Tarjeta } from '../../components/tarjeta/tarjeta';
import { Modal } from '../../components/modal/modal';
import { ArbitrosService } from '../../services/arbitros.service';
import { Arbitro } from '../../models/arbitro';
import { nombreDeporte } from '../../models/deportes';

@Component({
  imports: [Buscador, Tarjeta, Modal],
  selector: 'app-arbitros',
  styleUrl: './arbitros.css',
  templateUrl: './arbitros.html',
})
export class Arbitros {
  @ViewChild(Modal) modal!: Modal;

  protected arbitros = inject(ArbitrosService).arbitros;
  protected busqueda = signal('');
  protected seleccionado = signal<Arbitro | null>(null);
  protected nombreDeporte = nombreDeporte;

  protected arbitrosFiltrados = computed(() =>
    this.arbitros().filter((a) => a.nombre.toLowerCase().includes(this.busqueda().toLowerCase()))
  );

  verFicha(arbitro: Arbitro): void {
    this.seleccionado.set(arbitro);
    this.modal.abrir();
  }
}
