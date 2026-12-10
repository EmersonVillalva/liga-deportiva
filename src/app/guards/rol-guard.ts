import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { TipoUsuario } from '../models/usuario';

export const rolGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);

  const usuario = auth.usuario();
  if (!usuario) {
    toast.mostrar('Tienes que iniciar sesión para entrar ahí', 'warning');
    return router.createUrlTree(['/login']);
  }

  const roles = route.data['roles'] as TipoUsuario[] | undefined;
  if (roles && !roles.includes(usuario.tipo)) {
    toast.mostrar('No tienes permiso para entrar en esa página', 'danger');
    return router.createUrlTree([auth.rutaPanel()]);
  }
  return true;
};
