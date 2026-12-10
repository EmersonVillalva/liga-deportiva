export type EstadoPartido = 'programado' | 'revision' | 'finalizado';

export interface Partido {
  id: number;
  deporte: string;
  jornada: number;
  localId: number;
  visitanteId: number;
  arbitroId: number;
  fecha: string;
  ubicacion: string;
  resultado: string | null;
  resultadoLocal: string | null;
  resultadoVisitante: string | null;
  estado: EstadoPartido;
}

export interface DatosPartido {
  deporte: string;
  jornada: number;
  localId: number | null;
  visitanteId: number | null;
  arbitroId: number | null;
  fecha: string;
  ubicacion: string;
  resultado: string;
}

export interface FilaClasificacion {
  deporte: string;
  pos: number;
  equipo: string;
  pj: number;
  pg: number;
  pe: number;
  pp: number;
  puntos: number;
}

export function yaSeHaJugado(partido: Partido): boolean {
  return new Date(partido.fecha) <= new Date();
}
