import { Component, inject } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { RedesSociales } from './components/redes-sociales/redes-sociales';
import { ListaEnlaces } from './components/lista-enlaces/lista-enlaces';
import { Destacado } from './components/destacado/destacado';
import { TemaService } from './services/tema';
import { DESTACADO, ENLACES, PERFIL, REDES } from './data/perfil';

@Component({
  imports: [Perfil, RedesSociales, ListaEnlaces, Destacado],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  tema = inject(TemaService);
  perfil = PERFIL;
  enlaces = ENLACES;
  redes = REDES;
  destacado = DESTACADO;
}