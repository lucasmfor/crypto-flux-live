import { IS_DEMO } from "@/demo/mockMarket";
import { REFRESH_INTERVAL } from "@/hooks/useCryptoData";

interface Props {
  lastUpdated: Date;
  error: string | null;
}

export function StatusBar({ lastUpdated, error }: Props) {
  return (
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-gain animate-pulse-glow" />
        <span>{IS_DEMO ? "Cotações simuladas • ambiente de demonstração" : "Dados ao vivo • CoinGecko API"}</span>
      </div>
      <div>
        {error ? (
          <span className="text-loss">{error}</span>
        ) : (
          <span>
            Atualizado: {lastUpdated.toLocaleTimeString("pt-BR")} • Auto-refresh {REFRESH_INTERVAL / 1000}s
          </span>
        )}
      </div>
    </div>
  );
}
