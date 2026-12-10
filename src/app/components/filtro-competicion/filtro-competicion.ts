import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DEPORTES } from '../../models/deportes';

@Component({
  imports: [],
  selector: 'app-filtro-competicion',
  styleUrl: './filtro-competicion.css',
  templateUrl: './filtro-competicion.html',
})
export class FiltroCompeticion {
  @Input() etiqueta = 'Filtrar por competición:';
  @Input() valor = 'todos';

  @Output() cambio = new EventEmitter<string>();

  protected deportes = DEPORTES;

  seleccionar(evento: Event): void {
    const valor = (evento.target as HTMLSelectElement).value;
    this.cambio.emit(valor);
  }
}
