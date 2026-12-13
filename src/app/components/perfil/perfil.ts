import { Component, input } from '@angular/core';
import { PERFIL } from '../../data/perfil';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html',
})
export class Perfil {
  perfil = input.required<typeof PERFIL>();
}