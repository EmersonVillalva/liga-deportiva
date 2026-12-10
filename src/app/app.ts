import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { Toast } from './components/toast/toast';
import { EquiposService } from './services/equipos.service';
import { ArbitrosService } from './services/arbitros.service';

@Component({
  imports: [RouterOutlet, Header, Footer, Toast],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    inject(EquiposService).cargar();
    inject(ArbitrosService).cargar();
  }
}
