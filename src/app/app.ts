import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { RedesSociales } from './components/redes-sociales/redes-sociales';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { ENLACES, PERFIL, REDES } from './data/perfil';

@Component({
  imports: [Perfil, RedesSociales, ListaEnlaces],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  perfil = PERFIL;
  enlaces = ENLACES;
  redes = REDES;
}