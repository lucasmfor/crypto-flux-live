import { useState } from "react";
import { useCoinChart, formatCurrency } from "@/hooks/useCryptoData";
import type { CoinData } from "@/types/crypto";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const TIME_FILTERS = [
  { label: "1H", days: "0.04" },
  { label: "24H", days: "1" },
  { label: "7D", days: "7" },
  { label: "30D", days: "30" },
  { label: "1A", days: "365" },
];

interface Props {
  coin: CoinData | undefined;
}

export function PriceChart({ coin }: Props) {
  const [activeDays, setActiveDays] = useState("7");
  const { chartData, loading } = useCoinChart(coin?.id ?? "bitcoin", activeDays);

  if (!coin) return null;

  const isPositive = coin.price_change_percentage_24h >= 0;
  const strokeColor = isPositive ? "hsl(160,100%,45%)" : "hsl(0,85%,55%)";

  return (
    <div className="rounded-xl bg-card p-4 md:p-6 card-glow">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={coin.image} alt={coin.name} className="h-6 w-6" />
          <h2 className="text-lg font-bold text-foreground">
            Gráfico de {coin.name}
          </h2>
        </div>
        <div className="flex gap-1">
          {TIME_FILTERS.map((f) => (
            <button
              key={f.days}
              onClick={() => setActiveDays(f.days)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-all ${
                activeDays === f.days
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 md:h-80">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity={0.2} />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,14%,18%)" />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(t) => {
                  const d = new Date(t);
                  return activeDays === "1" || activeDays === "0.04"
                    ? d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
                    : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
                }}
                stroke="hsl(215,12%,30%)"
                tick={{ fontSize: 11, fontFamily: "JetBrains Mono" }}
                interval="preserveStartEnd"
              />
              <YAxis
                domain={["auto", "auto"]}
                tickFormatter={(v) => formatCurrency(v)}
                stroke="hsl(215,12%,30%)"
                tick={{ fontSize: 11, fontFamily: "JetBrains Mono" }}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(220,18%,10%)",
                  border: "1px solid hsl(220,14%,18%)",
                  borderRadius: "8px",
                  fontFamily: "JetBrains Mono",
                  fontSize: 12,
                }}
                labelFormatter={(t) => new Date(t).toLocaleString("pt-BR")}
                formatter={(value: number) => [formatCurrency(value), "Preço"]}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={strokeColor}
                strokeWidth={2}
                fill="url(#chartGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
