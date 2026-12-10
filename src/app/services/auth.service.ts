import { computed, inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { NuevoUsuario, TipoUsuario, Usuario } from '../models/usuario';

const CLAVE_SESION = 'ligaUsuario';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly usuario = signal<Usuario | null>(this.leerSesion());

  readonly estaLogueado = computed(() => this.usuario() !== null);

  readonly rutaPanel = computed(() => rutaSegunTipo(this.usuario()?.tipo));

  login(usuario: string, password: string): Observable<Usuario> {
    return this.http.post<Usuario>('/api/login', { usuario, password }).pipe(
      tap((u) => {
        sessionStorage.setItem(CLAVE_SESION, JSON.stringify(u));
        this.usuario.set(u);
      })
    );
  }

  registrar(datos: NuevoUsuario): Observable<Usuario> {
    return this.http.post<Usuario>('/api/usuarios', datos);
  }

  logout(): void {
    sessionStorage.removeItem(CLAVE_SESION);
    this.usuario.set(null);
    this.router.navigate(['/']);
  }

  private leerSesion(): Usuario | null {
    try {
      const guardado = sessionStorage.getItem(CLAVE_SESION);
      return guardado ? (JSON.parse(guardado) as Usuario) : null;
    } catch {
      return null;
    }
  }
}

export function rutaSegunTipo(tipo?: TipoUsuario): string {
  switch (tipo) {
    case 'admin':
      return '/admin';
    case 'capitán':
      return '/capitan';
    case 'árbitro':
      return '/arbitro';
    case 'normal':
      return '/usuario';
    default:
      return '/login';
  }
}
