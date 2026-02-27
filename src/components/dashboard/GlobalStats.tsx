import type { GlobalData } from "@/types/crypto";
import { formatCurrency } from "@/hooks/useCryptoData";

interface Props {
  data: GlobalData | null;
}

export function GlobalStats({ data }: Props) {
  if (!data) return null;

  const stats = [
    { label: "Cap. de Mercado", value: formatCurrency(data.total_market_cap.usd) },
    { label: "Volume 24h", value: formatCurrency(data.total_volume.usd) },
    { label: "Dominância BTC", value: `${data.market_cap_percentage.btc.toFixed(1)}%` },
    { label: "Criptos Ativas", value: data.active_cryptocurrencies.toLocaleString("pt-BR") },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg bg-card p-4 card-glow transition-all duration-300"
        >
          <p className="text-xs text-muted-foreground">{stat.label}</p>
          <p className="mt-1 font-mono text-lg font-bold text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
