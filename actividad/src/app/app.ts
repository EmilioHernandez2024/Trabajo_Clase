import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Laura } from './laura/laura';
import { Emilio } from './emilio/emilio';
import { Molly } from './molly/molly';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Laura],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('actividad');
}
