import { Component, OnInit, input, signal } from '@angular/core';
import { Enlace } from '../../data/perfil';

@Component({
  selector: 'app-boton-enlace',
  templateUrl: './boton-enlace.html',
})
export class BotonEnlace implements OnInit {
  enlace = input.required<Enlace>();
  clics = signal(0);

  ngOnInit() {
    this.clics.set(Number(localStorage.getItem(this.clave()) ?? 0));
  }

  registrarClic() {
    this.clics.update((n) => n + 1);
    localStorage.setItem(this.clave(), String(this.clics()));
  }

  private clave() {
    return `clics-${this.enlace().id}`;
  }
}