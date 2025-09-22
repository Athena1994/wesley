import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OHLC } from '../../models/stock.model';

@Component({
  selector: 'wesley-stock-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="chart-wrap">
    <svg [attr.viewBox]="viewBox" preserveAspectRatio="none" class="chart">
      <g *ngFor="let d of data; let i = index">
        <line [attr.x1]="x(i)" [attr.x2]="x(i)" [attr.y1]="y(d.high)" [attr.y2]="y(d.low)" stroke="#444" stroke-width="1"></line>
        <rect [attr.x]="x(i)-barHalf" [attr.y]="y(Math.max(d.open,d.close))" [attr.width]="barWidth" [attr.height]="Math.max(1, Math.abs(y(d.open)-y(d.close)))" [attr.fill]="d.close>=d.open ? '#2e7d32' : '#c62828'"></rect>
      </g>
    </svg>
  </div>
  `,
  styles: [`
    .chart-wrap { width:100%; height:320px; border:1px solid #ddd; }
    .chart { width:100%; height:100%; }
  `]
})
export class WesleyStockChartComponent implements OnChanges {
  @Input() data: OHLC[] = [];
  // expose global Math to the template (Angular template type checking requires referenced globals to be component properties)
  readonly Math = Math;
  width = 600; height = 320; viewBox = '0 0 600 320'; barWidth = 8; barHalf = 4;
  private min = 0; private max = 1;

  ngOnChanges(changes: SimpleChanges) { this.computeRange(); this.viewBox = `0 0 ${this.width} ${this.height}`; }
  computeRange() { if (!this.data || this.data.length===0) { this.min = 0; this.max = 1; return;} this.min = Math.min(...this.data.map(d=>d.low)); this.max = Math.max(...this.data.map(d=>d.high)); }
  x(i:number){ const pad=20; const usable=this.width-pad*2; const n=Math.max(1,this.data.length-1); return pad + usable * i / n; }
  y(v:number){ const pad=10; const usable=this.height-pad*2; if (this.max===this.min) return this.height/2; return pad + (this.max - v) / (this.max - this.min) * usable; }
}
