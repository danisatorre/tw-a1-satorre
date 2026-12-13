import { Injectable, effect, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemaService {
  oscuro = signal(this.leerPreferencia());

  constructor() {
    effect(() => {
      const oscuro = this.oscuro();
      document.documentElement.classList.toggle('dark', oscuro);
      localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro');
    });
  }

  alternar() {
    this.oscuro.update((valor) => !valor);
  }

  private leerPreferencia(): boolean {
    const guardado = localStorage.getItem('tema');
    if (guardado) return guardado === 'oscuro';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}