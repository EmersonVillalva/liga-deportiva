import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EquiposService } from '../../services/equipos.service';
import { ArbitrosService } from '../../services/arbitros.service';
import { ToastService } from '../../services/toast.service';
import { TipoUsuario } from '../../models/usuario';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);
  protected equipos = inject(EquiposService).equipos;
  protected arbitros = inject(ArbitrosService).arbitros;

  protected tipos: { valor: TipoUsuario; texto: string }[] = [
    { valor: 'normal', texto: 'Usuario (jugador o aficionado de un equipo)' },
    { valor: 'capitán', texto: 'Capitán de un equipo' },
    { valor: 'árbitro', texto: 'Árbitro' },
  ];

  protected datos = {
    nombre: '',
    usuario: '',
    password: '',
    confirmar: '',
    tipo: 'normal' as TipoUsuario,
    equipoId: null as number | null,
    arbitroId: null as number | null,
  };
  protected cargando = signal(false);
  protected error = signal('');

  get necesitaEquipo(): boolean {
    return this.datos.tipo === 'normal' || this.datos.tipo === 'capitán';
  }

  registrar(formulario: NgForm): void {
    this.error.set('');
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    if (this.datos.password !== this.datos.confirmar) {
      this.error.set('Las contraseñas no coinciden');
      return;
    }

    this.cargando.set(true);
    this.auth
      .registrar({
        nombre: this.datos.nombre,
        usuario: this.datos.usuario,
        password: this.datos.password,
        tipo: this.datos.tipo,
        equipoId: this.necesitaEquipo ? this.datos.equipoId : null,
        arbitroId: this.datos.tipo === 'árbitro' ? this.datos.arbitroId : null,
      })
      .subscribe({
        next: () => {
          this.cargando.set(false);
          this.toast.mostrar('Cuenta creada. Ya puedes iniciar sesión');
          this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => {
          this.cargando.set(false);
          this.error.set(err.error?.mensaje ?? 'No se ha podido crear la cuenta');
        },
      });
  }
}
