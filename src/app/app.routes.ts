import { Routes } from '@angular/router';
import { rolGuard } from './guards/rol-guard';
import { Inicio } from './pages/inicio/inicio';
import { Equipos } from './pages/equipos/equipos';
import { Resultados } from './pages/resultados/resultados';
import { Clasificaciones } from './pages/clasificaciones/clasificaciones';
import { Jugadores } from './pages/jugadores/jugadores';
import { Arbitros } from './pages/arbitros/arbitros';
import { Contacto } from './pages/contacto/contacto';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { IndexUsuario } from './pages/index-usuario/index-usuario';
import { IndexAdmin } from './pages/index-admin/index-admin';
import { IndexCapitan } from './pages/index-capitan/index-capitan';
import { IndexArbitro } from './pages/index-arbitro/index-arbitro';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Liga Deportiva del Instituto - Inicio' },
  { path: 'equipos', component: Equipos, title: 'Equipos - Liga Instituto' },
  { path: 'resultados', component: Resultados, title: 'Resultados - Liga Instituto' },
  { path: 'clasificaciones', component: Clasificaciones, title: 'Clasificaciones - Liga Instituto' },
  { path: 'jugadores', component: Jugadores, title: 'Jugadores - Liga Instituto' },
  { path: 'arbitros', component: Arbitros, title: 'Árbitros - Liga Instituto' },
  { path: 'contacto', component: Contacto, title: 'Contacto - Liga Instituto' },

  { path: 'login', component: Login, title: 'Iniciar sesión - Liga Instituto' },
  { path: 'registro', component: Registro, title: 'Registro - Liga Instituto' },

  { path: 'usuario', component: IndexUsuario, canActivate: [rolGuard], data: { roles: ['normal'] }, title: 'Mi panel - Liga Instituto' },
  { path: 'admin', component: IndexAdmin, canActivate: [rolGuard], data: { roles: ['admin'] }, title: 'Administración - Liga Instituto' },
  { path: 'capitan', component: IndexCapitan, canActivate: [rolGuard], data: { roles: ['capitán'] }, title: 'Panel de capitán - Liga Instituto' },
  { path: 'arbitro', component: IndexArbitro, canActivate: [rolGuard], data: { roles: ['árbitro'] }, title: 'Panel de árbitro - Liga Instituto' },

  { path: '**', redirectTo: '' },
];
