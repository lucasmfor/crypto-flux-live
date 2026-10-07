import type { ChartDataPoint, CoinData, GlobalData } from "@/types/crypto";

/**
 * Mercado simulado da versão de demonstração (VITE_DEMO=1).
 * Os nomes das moedas são reais, mas todos os preços, volumes e índices são inventados:
 * partem de valores de referência e variam em passeio aleatório a cada atualização.
 * Nenhuma chamada externa é feita.
 */

export const IS_DEMO = import.meta.env.VITE_DEMO === "1";

interface CoinSeed {
  id: string;
  symbol: string;
  name: string;
  price: number;
  supply: number;
  color: string;
}

const SEEDS: CoinSeed[] = [
  { id: "bitcoin", symbol: "btc", name: "Bitcoin", price: 61250, supply: 19.7e6, color: "#f7931a" },
  { id: "ethereum", symbol: "eth", name: "Ethereum", price: 2480, supply: 120.2e6, color: "#627eea" },
  { id: "binancecoin", symbol: "bnb", name: "BNB", price: 560, supply: 146e6, color: "#f3ba2f" },
  { id: "solana", symbol: "sol", name: "Solana", price: 142, supply: 468e6, color: "#14f195" },
  { id: "ripple", symbol: "xrp", name: "XRP", price: 0.58, supply: 56e9, color: "#23292f" },
  { id: "cardano", symbol: "ada", name: "Cardano", price: 0.36, supply: 35e9, color: "#0033ad" },
  { id: "dogecoin", symbol: "doge", name: "Dogecoin", price: 0.11, supply: 146e9, color: "#c2a633" },
  { id: "avalanche-2", symbol: "avax", name: "Avalanche", price: 26.4, supply: 406e6, color: "#e84142" },
  { id: "polkadot", symbol: "dot", name: "Polkadot", price: 4.3, supply: 1.5e9, color: "#e6007a" },
  { id: "matic-network", symbol: "matic", name: "Polygon", price: 0.39, supply: 9.3e9, color: "#8247e5" },
  { id: "chainlink", symbol: "link", name: "Chainlink", price: 11.2, supply: 608e6, color: "#2a5ada" },
  { id: "litecoin", symbol: "ltc", name: "Litecoin", price: 66, supply: 75e6, color: "#345d9d" },
  { id: "tron", symbol: "trx", name: "TRON", price: 0.15, supply: 87e9, color: "#ff060a" },
  { id: "stellar", symbol: "xlm", name: "Stellar", price: 0.094, supply: 29e9, color: "#14b6e7" },
  { id: "uniswap", symbol: "uni", name: "Uniswap", price: 6.9, supply: 600e6, color: "#ff007a" },
];

const HOUR = 3600_000;

// PRNG determinístico (mulberry32): a demo abre sempre com o mesmo cenário.
function prng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFromText(text: string) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Série de preços terminando em `endPrice`, com volatilidade própria de cada moeda. */
function randomWalk(seed: number, points: number, endPrice: number, volatility: number) {
  const rand = prng(seed);
  const series = [endPrice];
  for (let i = 1; i < points; i++) {
    const shock = (rand() - 0.5) * 2 * volatility;
    series.push(series[i - 1] / (1 + shock));
  }
  return series.reverse();
}

function icon(seed: CoinSeed) {
  const text = seed.symbol.toUpperCase().slice(0, 4);
  const size = text.length > 3 ? 11 : 13;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<circle cx="16" cy="16" r="16" fill="${seed.color}"/>` +
    `<text x="16" y="20.5" font-family="Arial,sans-serif" font-size="${size}" font-weight="700" ` +
    `text-anchor="middle" fill="#ffffff">${text}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface CoinState {
  seed: CoinSeed;
  price: number;
  open24h: number;
  spark: number[];
  volatility: number;
}

const state: CoinState[] = SEEDS.map((seed, i) => {
  const rand = prng(seedFromText(seed.id));
  const volatility = 0.004 + rand() * 0.01 + (i > 5 ? 0.004 : 0);
  const spark = randomWalk(seedFromText(seed.id) + 1, 168, seed.price, volatility);
  return { seed, price: seed.price, open24h: spark[spark.length - 25], spark, volatility };
});

/** Avança o mercado um passo (chamado a cada atualização da tela). */
function tick() {
  for (const coin of state) {
    const shock = (Math.random() - 0.5) * 2 * coin.volatility * 0.6;
    coin.price = coin.price * (1 + shock);
    coin.spark = [...coin.spark.slice(1), coin.price];
  }
}

let started = false;

export function getMockCoins(): CoinData[] {
  if (started) tick();
  started = true;
  return state
    .map((coin) => ({
      id: coin.seed.id,
      symbol: coin.seed.symbol,
      name: coin.seed.name,
      image: icon(coin.seed),
      current_price: coin.price,
      market_cap: coin.price * coin.seed.supply,
      market_cap_rank: 0,
      total_volume: coin.price * coin.seed.supply * (0.02 + coin.volatility * 3),
      price_change_percentage_24h: ((coin.price - coin.open24h) / coin.open24h) * 100,
      sparkline_in_7d: { price: coin.spark },
    }))
    .sort((a, b) => b.market_cap - a.market_cap)
    .map((coin, i) => ({ ...coin, market_cap_rank: i + 1 }));
}

export function getMockGlobal(coins: CoinData[]): GlobalData {
  const total = coins.reduce((sum, c) => sum + c.market_cap, 0);
  const volume = coins.reduce((sum, c) => sum + c.total_volume, 0);
  const cap = (id: string) => coins.find((c) => c.id === id)?.market_cap ?? 0;
  const change =
    coins.reduce((sum, c) => sum + c.price_change_percentage_24h * c.market_cap, 0) / (total || 1);
  return {
    total_market_cap: { usd: total },
    total_volume: { usd: volume },
    market_cap_percentage: { btc: (cap("bitcoin") / total) * 100, eth: (cap("ethereum") / total) * 100 },
    active_cryptocurrencies: coins.length,
    market_cap_change_percentage_24h_usd: change,
  };
}

const CHART_POINTS: Record<string, { points: number; step: number }> = {
  "0.04": { points: 60, step: 60_000 },
  "1": { points: 96, step: HOUR / 4 },
  "7": { points: 168, step: HOUR },
  "30": { points: 180, step: 4 * HOUR },
  "365": { points: 365, step: 24 * HOUR },
};

export function getMockChart(coinId: string, days: string): ChartDataPoint[] {
  const coin = state.find((c) => c.seed.id === coinId) ?? state[0];
  const { points, step } = CHART_POINTS[days] ?? CHART_POINTS["7"];
  const scale = Math.sqrt(step / HOUR);
  const prices = randomWalk(seedFromText(coinId + days), points, coin.price, coin.volatility * scale);
  const now = Date.now();
  return prices.map((price, i) => ({ timestamp: now - (points - 1 - i) * step, price }));
}

/** Índice de medo e ganância derivado da variação simulada do mercado (0 a 100). */
export function getMockFearGreed() {
  const caps = state.map((c) => c.price * c.seed.supply);
  const total = caps.reduce((sum, cap) => sum + cap, 0);
  const change = state.reduce((sum, c, i) => sum + ((c.price - c.open24h) / c.open24h) * 100 * caps[i], 0) / total;
  const value = Math.round(Math.min(95, Math.max(5, 50 + change * 6)));
  const label =
    value <= 25 ? "Medo Extremo" : value <= 45 ? "Medo" : value <= 55 ? "Neutro" : value <= 75 ? "Ganância" : "Ganância Extrema";
  return { value, label };
}
