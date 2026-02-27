import type { CoinData } from "@/types/crypto";
import { formatCurrency, formatPercentage } from "@/hooks/useCryptoData";
import { TrendingUp, TrendingDown } from "lucide-react";

interface Props {
  coins: CoinData[];
}

export function TopGainersLosers({ coins }: Props) {
  const sorted = [...coins].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  const gainers = sorted.slice(0, 5);
  const losers = sorted.slice(-5).reverse();

  const renderList = (list: CoinData[], type: "gain" | "loss") => (
    <div className="flex-1 rounded-xl bg-card p-4 card-glow">
      <div className="mb-3 flex items-center gap-2">
        {type === "gain" ? (
          <TrendingUp className="h-5 w-5 text-gain" />
        ) : (
          <TrendingDown className="h-5 w-5 text-loss" />
        )}
        <h3 className="font-semibold text-foreground">
          {type === "gain" ? "Maiores Altas" : "Maiores Quedas"}
        </h3>
      </div>
      <div className="space-y-2">
        {list.map((coin) => (
          <div
            key={coin.id}
            className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <img src={coin.image} alt={coin.name} className="h-5 w-5" />
              <span className="text-sm font-medium text-foreground">{coin.symbol.toUpperCase()}</span>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs text-foreground">{formatCurrency(coin.current_price)}</p>
              <p className={`font-mono text-xs font-semibold ${type === "gain" ? "text-gain" : "text-loss"}`}>
                {formatPercentage(coin.price_change_percentage_24h)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {renderList(gainers, "gain")}
      {renderList(losers, "loss")}
    </div>
  );
}
