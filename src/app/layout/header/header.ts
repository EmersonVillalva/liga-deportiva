import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

declare const bootstrap: any;

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected auth = inject(AuthService);
  private toast = inject(ToastService);

  @ViewChild('menu') menu!: ElementRef<HTMLElement>;

  protected enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/equipos', texto: 'Equipos' },
    { ruta: '/resultados', texto: 'Resultados' },
    { ruta: '/clasificaciones', texto: 'Clasificaciones' },
    { ruta: '/jugadores', texto: 'Jugadores' },
    { ruta: '/arbitros', texto: 'Árbitros' },
    { ruta: '/contacto', texto: 'Contacto' },
  ];

  cerrarMenu(): void {
    bootstrap.Collapse.getInstance(this.menu.nativeElement)?.hide();
  }

  cerrarSesion(): void {
    this.cerrarMenu();
    this.auth.logout();
    this.toast.mostrar('Has cerrado la sesión', 'info');
  }
}
