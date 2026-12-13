import { Component, input } from '@angular/core';
import { DESTACADO } from '../../data/perfil';

@Component({
  selector: 'app-destacado',
  templateUrl: './destacado.html',
})
export class Destacado {
  destacado = input.required<typeof DESTACADO>();
}
