import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jugador } from '../models/jugador';

@Service()
export class JugadoresService {
  private http = inject(HttpClient);

  getJugadores(): Observable<Jugador[]> {
    return this.http.get<Jugador[]>('/api/jugadores');
  }
}
