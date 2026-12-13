import { Component, input } from '@angular/core';
import { Red } from '../../data/perfil';

@Component({
  selector: 'app-redes-sociales',
  templateUrl: './redes-sociales.html',
})
export class RedesSociales {
  redes = input.required<Red[]>();
}