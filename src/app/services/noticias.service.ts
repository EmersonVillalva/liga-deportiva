import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Noticia } from '../models/noticia';

@Service()
export class NoticiasService {
  private http = inject(HttpClient);

  getNoticias(): Observable<Noticia[]> {
    return this.http.get<Noticia[]>('/api/noticias');
  }
}
