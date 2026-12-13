import { Component } from '@angular/core';
import { Perfil } from './components/perfil/perfil';
import { PERFIL } from './data/perfil';

@Component({
  imports: [Perfil],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  perfil = PERFIL;
}