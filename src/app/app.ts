import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipesComponent } from "./pipes-component/pipes-component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PipesComponent,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipes_demo');
}