import { Component, input } from '@angular/core';
import { Enlace } from '../../data/perfil';
import { BotonEnlace } from '../boton-enlace/boton-enlace';

@Component({
  imports: [BotonEnlace],
  selector: 'app-lista-enlaces',
  templateUrl: './lista-enlaces.html',
})
export class ListaEnlaces {
  enlaces = input.required<Enlace[]>();
}