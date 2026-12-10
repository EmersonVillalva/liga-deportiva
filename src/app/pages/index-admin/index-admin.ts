import { Component, computed, inject, OnInit, signal, ViewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { TarjetaPartido } from '../../components/tarjeta-partido/tarjeta-partido';
import { FormularioPartido } from '../../components/formulario-partido/formulario-partido';
import { Modal } from '../../components/modal/modal';
import { AuthService } from '../../services/auth.service';
import { PartidosService } from '../../services/partidos.service';
import { ToastService } from '../../services/toast.service';
import { DatosPartido, EstadoPartido, Partido } from '../../models/partido';

@Component({
  imports: [TarjetaPartido, FormularioPartido, Modal],
  selector: 'app-index-admin',
  styleUrl: './index-admin.css',
  templateUrl: './index-admin.html',
})
export class IndexAdmin implements OnInit {
  private partidosService = inject(PartidosService);
  private toast = inject(ToastService);
  protected usuario = inject(AuthService).usuario;

  @ViewChild(Modal) modal!: Modal;

  protected partidos = signal<Partido[]>([]);
  protected cargando = signal(true);
  protected filtroEstado = signal<'todos' | EstadoPartido>('todos');
  protected formularioVisible = signal(false);
  protected partidoEditando = signal<Partido | null>(null);

  protected filtros: { valor: 'todos' | EstadoPartido; texto: string }[] = [
    { valor: 'todos', texto: 'Todos' },
    { valor: 'programado', texto: 'Programados' },
    { valor: 'revision', texto: 'Pendientes de revisión' },
    { valor: 'finalizado', texto: 'Finalizados' },
  ];

  protected pendientesRevision = computed(() => this.partidos().filter((p) => p.estado === 'revision').length);

  protected partidosFiltrados = computed(() => {
    const lista = this.filtroEstado() === 'todos'
      ? this.partidos()
      : this.partidos().filter((p) => p.estado === this.filtroEstado());
    return [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha));
  });

  ngOnInit(): void {
    this.partidosService.getPartidos().subscribe({
      next: (partidos) => {
        this.partidos.set(partidos);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  nuevoPartido(): void {
    this.partidoEditando.set(null);
    this.formularioVisible.set(true);
    this.modal.abrir();
  }

  editarPartido(partido: Partido): void {
    this.partidoEditando.set(partido);
    this.formularioVisible.set(true);
    this.modal.abrir();
  }

  guardar(datos: DatosPartido): void {
    const editando = this.partidoEditando();
    const peticion = editando
      ? this.partidosService.actualizar(editando.id, datos)
      : this.partidosService.crear(datos);

    peticion.subscribe({
      next: (guardado) => {
        this.partidos.update((lista) =>
          editando ? lista.map((p) => (p.id === guardado.id ? guardado : p)) : [...lista, guardado]
        );
        this.toast.mostrar(editando ? 'Partido actualizado' : 'Partido creado');
        this.modal.cerrar();
      },
      error: (err: HttpErrorResponse) => {
        this.toast.mostrar(err.error?.mensaje ?? 'No se ha podido guardar el partido', 'danger');
      },
    });
  }

  alCerrarModal(): void {
    this.formularioVisible.set(false);
    this.partidoEditando.set(null);
  }
}
