import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';

declare const bootstrap: any;

@Component({
  imports: [],
  selector: 'app-modal',
  styleUrl: './modal.css',
  templateUrl: './modal.html',
})
export class Modal implements AfterViewInit, OnDestroy {
  @Input() titulo = '';
  @Input() tamano: 'modal-sm' | 'modal-lg' | 'modal-xl' | '' = 'modal-lg';
  @Input() mostrarPie = true;

  @Output() cerrado = new EventEmitter<void>();

  @ViewChild('modalEl') modalEl!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    this.modalEl.nativeElement.addEventListener('hidden.bs.modal', () => this.cerrado.emit());
  }

  abrir(): void {
    bootstrap.Modal.getOrCreateInstance(this.modalEl.nativeElement).show();
  }

  cerrar(): void {
    bootstrap.Modal.getInstance(this.modalEl.nativeElement)?.hide();
  }

  ngOnDestroy(): void {
    bootstrap.Modal.getInstance(this.modalEl.nativeElement)?.dispose();
    document.querySelectorAll('.modal-backdrop').forEach((fondo) => fondo.remove());
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('padding-right');
  }
}
