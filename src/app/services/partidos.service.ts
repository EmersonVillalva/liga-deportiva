import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatosPartido, EstadoPartido, FilaClasificacion, Partido } from '../models/partido';

@Service()
export class PartidosService {
  private http = inject(HttpClient);
  private url = '/api/partidos';

  getPartidos(filtros: { equipoId?: number | null; arbitroId?: number | null; estado?: EstadoPartido } = {}): Observable<Partido[]> {
    let params = new HttpParams();
    for (const [clave, valor] of Object.entries(filtros)) {
      if (valor !== undefined && valor !== null) params = params.set(clave, String(valor));
    }
    return this.http.get<Partido[]>(this.url, { params });
  }

  crear(datos: DatosPartido): Observable<Partido> {
    return this.http.post<Partido>(this.url, datos);
  }

  actualizar(id: number, datos: DatosPartido): Observable<Partido> {
    return this.http.put<Partido>(`${this.url}/${id}`, datos);
  }

  enviarResultado(id: number, resultado: string, equipoId: number | null): Observable<Partido> {
    return this.http.patch<Partido>(`${this.url}/${id}/resultado`, { resultado, equipoId });
  }

  getClasificaciones(): Observable<FilaClasificacion[]> {
    return this.http.get<FilaClasificacion[]>('/api/clasificaciones');
  }
}
