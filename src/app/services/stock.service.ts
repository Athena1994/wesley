import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { OHLC, StockSummary } from '../models/stock.model';

@Injectable({ providedIn: 'root' })
export class StockService {
  private stocks: StockSummary[] = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corp.' },
    { symbol: 'TSLA', name: 'Tesla, Inc.' }
  ];

  getStocks(): Observable<StockSummary[]> { return of(this.stocks); }

  getOHLC(symbol: string): Observable<OHLC[]> {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    const base = 100 + (symbol.charCodeAt(0) % 20);
    const data: OHLC[] = [];
    for (let i = 30; i >= 0; i--) {
      const t = new Date(now - i * day).toISOString();
      const o = base + Math.sin(i / 3) * 2 + Math.random() * 2;
      const c = o + (Math.random() - 0.5) * 3;
      const h = Math.max(o, c) + Math.random() * 2;
      const l = Math.min(o, c) - Math.random() * 2;
      const v = Math.round(100000 + Math.random() * 50000);
      data.push({ time: t, open: round(o), high: round(h), low: round(l), close: round(c), volume: v });
    }
    return of(data);
  }
}

function round(n: number) { return Math.round(n * 100) / 100; }
