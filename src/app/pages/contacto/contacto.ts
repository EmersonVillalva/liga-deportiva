import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  imports: [FormsModule],
  selector: 'app-contacto',
  styleUrl: './contacto.css',
  templateUrl: './contacto.html',
})
export class Contacto implements AfterViewInit {
  private toast = inject(ToastService);
  private elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  protected datos = { nombre: '', email: '', mensaje: '' };

  ngAfterViewInit(): void {
    this.elemento.nativeElement.querySelectorAll<HTMLElement>('.accordion-collapse').forEach((seccion) => {
      seccion.addEventListener('show.bs.collapse', () => console.log('Pregunta abierta:', seccion.id));
      seccion.addEventListener('hide.bs.collapse', () => console.log('Pregunta cerrada:', seccion.id));
    });
  }

  enviar(formulario: NgForm): void {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    formulario.resetForm();
    this.toast.mostrar('Mensaje enviado correctamente.');
  }
}
