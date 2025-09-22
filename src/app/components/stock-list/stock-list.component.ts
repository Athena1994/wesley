import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock.service';
import { StockSummary } from '../../models/stock.model';

@Component({
  selector: 'wesley-stock-list',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="stock-list">
    <h4>Symbols</h4>
    <ul>
      <li *ngFor="let s of stocks" (click)="select(s)" [class.selected]="s.symbol===selected">{{s.symbol}} - {{s.name}}</li>
    </ul>
  </div>
  `,
  styles: [`
    .stock-list { padding: 8px; }
    ul { list-style: none; padding: 0; }
    li { cursor: pointer; padding: 4px; }
    li.selected { background: #eee; }
  `]
})
export class WesleyStockListComponent {
  stocks: StockSummary[] = [];
  selected?: string;
  @Output() stockSelected = new EventEmitter<string>();

  constructor(private s: StockService) { this.s.getStocks().subscribe(x => this.stocks = x); }

  select(stock: StockSummary) { this.selected = stock.symbol; this.stockSelected.emit(stock.symbol); }
}
