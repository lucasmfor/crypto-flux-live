export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h: number;
  sparkline_in_7d: {
    price: number[];
  };
}

export interface GlobalData {
  total_market_cap: { usd: number };
  total_volume: { usd: number };
  market_cap_percentage: { btc: number; eth: number };
  active_cryptocurrencies: number;
  market_cap_change_percentage_24h_usd: number;
}

export interface ChartDataPoint {
  timestamp: number;
  price: number;
}

export interface FearGreedData {
  value: string;
  value_classification: string;
  timestamp: string;
}
