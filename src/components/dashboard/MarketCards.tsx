import type { CoinData } from "@/types/crypto";
import { formatCurrency, formatPercentage } from "@/hooks/useCryptoData";
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";

interface Props {
  coins: CoinData[];
  onSelectCoin: (id: string) => void;
  selectedCoinId: string;
}

export function MarketCards({ coins, onSelectCoin, selectedCoinId }: Props) {
  const targetCoins = ["bitcoin", "ethereum", "binancecoin", "solana", "ripple", "cardano", "dogecoin", "avalanche-2", "polkadot", "matic-network"];
  const filtered = targetCoins
    .map((id) => coins.find((c) => c.id === id))
    .filter(Boolean) as CoinData[];

  return (
    <div>
      <h2 className="mb-4 text-lg font-bold text-foreground">Visão Geral do Mercado</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {filtered.map((coin) => {
          const isPositive = coin.price_change_percentage_24h >= 0;
          const sparkData = coin.sparkline_in_7d?.price.slice(-24).map((price, i) => ({ i, price })) ?? [];
          const isSelected = coin.id === selectedCoinId;

          return (
            <button
              key={coin.id}
              onClick={() => onSelectCoin(coin.id)}
              className={`group relative rounded-lg bg-card p-4 text-left transition-all duration-300 card-glow ${
                isSelected ? "neon-border ring-1 ring-primary/30" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={coin.image} alt={coin.name} className="h-8 w-8" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-foreground">{coin.name}</p>
                  <p className="font-mono text-xs uppercase text-muted-foreground">{coin.symbol}</p>
                </div>
              </div>
              <div className="mt-3">
                <p className="font-mono text-lg font-bold text-foreground">
                  {formatCurrency(coin.current_price)}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${isPositive ? "text-gain" : "text-loss"}`}>
                    {formatPercentage(coin.price_change_percentage_24h)}
                  </span>
                  <div className="h-8 w-16">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={sparkData}>
                        <defs>
                          <linearGradient id={`spark-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"} stopOpacity={0.3} />
                            <stop offset="100%" stopColor={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <YAxis hide domain={["dataMin", "dataMax"]} />
                        <Area type="monotone" dataKey="price" stroke={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"} strokeWidth={1.5} fill={`url(#spark-${coin.id})`} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                <span>Cap: {formatCurrency(coin.market_cap)}</span>
                <span>Vol: {formatCurrency(coin.total_volume)}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
