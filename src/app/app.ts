import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Landmarks } from './pages/landmarks/landmarks';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Landmarks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-ui_HW2');
}
