import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponenteUno } from './componente-uno/componente-uno';
import { ComponenteDos } from './componente-dos/componente-dos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComponenteUno, ComponenteDos],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('yamaha');
}
