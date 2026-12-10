import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, rutaSegunTipo } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  protected datos = { usuario: '', password: '' };
  protected cargando = signal(false);
  protected error = signal('');

  entrar(formulario: NgForm): void {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    this.cargando.set(true);
    this.error.set('');

    this.auth.login(this.datos.usuario, this.datos.password).subscribe({
      next: (usuario) => {
        this.cargando.set(false);
        this.toast.mostrar(`¡Hola, ${usuario.nombre}!`);
        this.router.navigateByUrl(rutaSegunTipo(usuario.tipo));
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        this.error.set(
          err.status === 401 ? 'Usuario o contraseña incorrectos' : 'No se puede conectar con el servidor'
        );
      },
    });
  }
}
