import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WesleyStockExplorerComponent } from './components/stock-explorer/stock-explorer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WesleyStockExplorerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wesley');
}
