import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Noticias } from '../../components/noticias/noticias';
import { Inscripcion } from '../../components/inscripcion/inscripcion';

@Component({
  imports: [RouterLink, Noticias, Inscripcion],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio implements AfterViewInit {
  private elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  protected competiciones = [
    { nombre: 'Fútbol', texto: 'Liga de fútbol 11.', imagen: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=300&fit=crop' },
    { nombre: 'Baloncesto', texto: 'Liga de baloncesto 5x5.', imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=300&fit=crop' },
    { nombre: 'Tenis', texto: 'Torneo individual.', imagen: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=300&fit=crop' },
    { nombre: 'Balonmano', texto: 'Liga de balonmano.', imagen: 'https://images.unsplash.com/photo-1552667466-07770ae110d0?w=600&h=300&fit=crop' },
    { nombre: 'Voleibol', texto: 'Liga de voleibol.', imagen: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&h=300&fit=crop' },
  ];

  ngAfterViewInit(): void {
    const secciones = this.elemento.nativeElement.querySelectorAll<HTMLElement>('.accordion-collapse');
    secciones.forEach((seccion) => {
      seccion.addEventListener('show.bs.collapse', () => console.log('Sección abierta:', seccion.id));
      seccion.addEventListener('hide.bs.collapse', () => console.log('Sección cerrada:', seccion.id));
    });
  }
}
