import type { CoinData } from "@/types/crypto";
import { formatCurrency, formatPercentage } from "@/hooks/useCryptoData";

interface TickerProps {
  coins: CoinData[];
}

export function LiveTicker({ coins }: TickerProps) {
  if (coins.length === 0) return null;

  const items = [...coins.slice(0, 20), ...coins.slice(0, 20)];

  return (
    <div className="border-b border-border bg-muted/30 overflow-hidden">
      <div className="animate-ticker flex whitespace-nowrap py-2">
        {items.map((coin, i) => (
          <div key={`${coin.id}-${i}`} className="inline-flex items-center gap-2 px-6">
            <img src={coin.image} alt={coin.name} className="h-4 w-4" />
            <span className="font-mono text-xs text-muted-foreground uppercase">
              {coin.symbol}
            </span>
            <span className="font-mono text-xs text-foreground">
              {formatCurrency(coin.current_price)}
            </span>
            <span
              className={`font-mono text-xs ${
                coin.price_change_percentage_24h >= 0 ? "text-gain" : "text-loss"
              }`}
            >
              {formatPercentage(coin.price_change_percentage_24h)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
