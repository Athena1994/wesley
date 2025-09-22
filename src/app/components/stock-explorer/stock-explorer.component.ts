import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WesleyStockListComponent } from '../stock-list/stock-list.component';
import { WesleyStockChartComponent } from '../stock-chart/stock-chart.component';
import { StockService } from '../../services/stock.service';
import { OHLC } from '../../models/stock.model';

@Component({
  selector: 'wesley-stock-explorer',
  standalone: true,
  imports: [CommonModule, WesleyStockListComponent, WesleyStockChartComponent],
  template: `
  <div class="explorer">
    <aside class="left"><wesley-stock-list (stockSelected)="onSelect($event)"></wesley-stock-list></aside>
    <main class="right">
      <h3 *ngIf="symbol">{{symbol}} — Price</h3>
      <wesley-stock-chart [data]="ohlc"></wesley-stock-chart>
    </main>
  </div>
  `,
  styles: [`
    .explorer{display:flex;gap:12px}
    .left{width:220px}
    .right{flex:1}
  `]
})
export class WesleyStockExplorerComponent {
  symbol?: string; ohlc: OHLC[] = [];
  constructor(private s: StockService){}
  onSelect(symbol:string){ this.symbol = symbol; this.s.getOHLC(symbol).subscribe(d => this.ohlc = d); }
}
