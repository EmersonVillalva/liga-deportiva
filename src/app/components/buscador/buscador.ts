import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-buscador',
  styleUrl: './buscador.css',
  templateUrl: './buscador.html',
})
export class Buscador {
  @Input() etiqueta = 'Buscar:';
  @Input() placeholder = 'Escribe un nombre...';

  @Output() buscar = new EventEmitter<string>();

  escribir(evento: Event): void {
    this.buscar.emit((evento.target as HTMLInputElement).value);
  }
}
