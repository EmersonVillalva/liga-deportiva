export type TipoUsuario = 'admin' | 'normal' | 'capitán' | 'árbitro';

export interface Usuario {
  id: number;
  nombre: string;
  usuario: string;
  tipo: TipoUsuario;
  equipoId: number | null;
  arbitroId: number | null;
}

export interface NuevoUsuario {
  nombre: string;
  usuario: string;
  password: string;
  tipo: TipoUsuario;
  equipoId: number | null;
  arbitroId: number | null;
}
