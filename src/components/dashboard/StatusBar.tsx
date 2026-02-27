interface Props {
  lastUpdated: Date;
  error: string | null;
}

export function StatusBar({ lastUpdated, error }: Props) {
  return (
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-gain animate-pulse-glow" />
        <span>Dados ao vivo • CoinGecko API</span>
      </div>
      <div>
        {error ? (
          <span className="text-loss">{error}</span>
        ) : (
          <span>
            Atualizado: {lastUpdated.toLocaleTimeString("pt-BR")} • Auto-refresh 30s
          </span>
        )}
      </div>
    </div>
  );
}
