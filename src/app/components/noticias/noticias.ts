import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { NoticiasService } from '../../services/noticias.service';
import { Noticia } from '../../models/noticia';
import { Modal } from '../modal/modal';

declare const bootstrap: any;

@Component({
  imports: [Modal],
  selector: 'app-noticias',
  styleUrl: './noticias.css',
  templateUrl: './noticias.html',
})
export class Noticias implements OnInit {
  private noticiasService = inject(NoticiasService);

  protected noticias = signal<Noticia[]>([]);
  protected actual = signal(0);
  protected seleccionada = signal<Noticia | null>(null);

  @ViewChild(Modal) modal!: Modal;

  @ViewChild('carrusel') set carrusel(ref: ElementRef<HTMLElement> | undefined) {
    if (!ref) return;
    const elemento = ref.nativeElement;
    bootstrap.Carousel.getOrCreateInstance(elemento, { interval: 5000, ride: 'carousel' });
    elemento.addEventListener('slid.bs.carousel', (evento: any) => this.actual.set(evento.to));
  }

  ngOnInit(): void {
    this.noticiasService.getNoticias().subscribe((noticias) => this.noticias.set(noticias));
  }

  leerMas(noticia: Noticia): void {
    this.seleccionada.set(noticia);
    this.modal.abrir();
  }
}
