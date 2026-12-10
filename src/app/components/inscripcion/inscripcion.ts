import { AfterViewInit, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DEPORTES } from '../../models/deportes';
import { ToastService } from '../../services/toast.service';

declare const bootstrap: any;

@Component({
  imports: [FormsModule],
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.css',
  templateUrl: './inscripcion.html',
})
export class Inscripcion implements AfterViewInit {
  private toast = inject(ToastService);

  @ViewChild('modal') modal!: ElementRef<HTMLElement>;
  @ViewChild('campoNombre') campoNombre!: ElementRef<HTMLInputElement>;
  @ViewChild('formulario') formulario!: NgForm;

  protected deportes = DEPORTES;
  protected datos = { nombre: '', email: '', competicion: 'futbol' };

  ngAfterViewInit(): void {
    const elemento = this.modal.nativeElement;
    elemento.addEventListener('shown.bs.modal', () => this.campoNombre.nativeElement.focus());
    elemento.addEventListener('hidden.bs.modal', () => this.formulario.resetForm({ competicion: 'futbol' }));
  }

  abrir(): void {
    bootstrap.Modal.getOrCreateInstance(this.modal.nativeElement).show();
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.control.markAllAsTouched();
      return;
    }
    bootstrap.Modal.getInstance(this.modal.nativeElement)?.hide();
    this.toast.mostrar('Formulario enviado correctamente.');
  }
}
