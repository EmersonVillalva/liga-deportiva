import { Component, effect, ElementRef, inject, ViewChild } from '@angular/core';
import { ToastService } from '../../services/toast.service';

declare const bootstrap: any;

@Component({
  imports: [],
  selector: 'app-toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  protected toastService = inject(ToastService);

  @ViewChild('toastEl') toastEl?: ElementRef<HTMLElement>;

  constructor() {
    effect(() => {
      const aviso = this.toastService.aviso();
      if (aviso && this.toastEl) {
        bootstrap.Toast.getOrCreateInstance(this.toastEl.nativeElement).show();
      }
    });
  }
}
