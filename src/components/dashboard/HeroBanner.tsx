import type { CoinData } from "@/types/crypto";
import { formatCurrency, formatPercentage } from "@/hooks/useCryptoData";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";

interface Props {
  coin: CoinData;
}

export function HeroBanner({ coin }: Props) {
  const isPositive = coin.price_change_percentage_24h >= 0;
  const sparkData = coin.sparkline_in_7d?.price.slice(-24).map((price, i) => ({
    i,
    price,
  })) ?? [];

  return (
    <div className="relative overflow-hidden rounded-xl bg-card p-6 md:p-8 card-glow neon-border">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img src={coin.image} alt="Bitcoin" className="h-14 w-14 md:h-16 md:w-16" />
          <div>
            <p className="text-sm text-muted-foreground">Bitcoin (BTC)</p>
            <p className="font-mono text-3xl font-black text-foreground md:text-5xl glow-green">
              {formatCurrency(coin.current_price)}
            </p>
            <div className={`mt-1 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
              isPositive ? "bg-gain/10 text-gain" : "bg-loss/10 text-loss"
            }`}>
              {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              {formatPercentage(coin.price_change_percentage_24h)} (24h)
            </div>
          </div>
        </div>
        <div className="h-20 w-full md:h-24 md:w-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"} stopOpacity={0} />
                </linearGradient>
              </defs>
              <YAxis hide domain={["dataMin", "dataMax"]} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)"}
                strokeWidth={2}
                fill="url(#heroGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
