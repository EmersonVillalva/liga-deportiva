import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tarjeta',
  styleUrl: './tarjeta.css',
  templateUrl: './tarjeta.html',
})
export class Tarjeta {
  @Input({ required: true }) titulo!: string;
  @Input() texto = '';
  @Input() etiqueta = '';
  @Input() textoBoton = 'Ver detalle';

  @Output() ver = new EventEmitter<void>();
}
