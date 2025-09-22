export interface OHLC {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface StockSummary {
  symbol: string;
  name: string;
}
