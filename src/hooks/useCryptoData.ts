import { useState, useEffect, useCallback, useRef } from "react";
import type { CoinData, GlobalData, ChartDataPoint } from "@/types/crypto";
import { IS_DEMO, getMockChart, getMockCoins, getMockGlobal } from "@/demo/mockMarket";

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";
// Na demo o mercado é simulado localmente, então dá para atualizar mais vezes.
export const REFRESH_INTERVAL = IS_DEMO ? 5000 : 30000;

export function useCryptoData() {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [globalData, setGlobalData] = useState<GlobalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const fetchData = useCallback(async () => {
    if (IS_DEMO) {
      const mockCoins = getMockCoins();
      setCoins(mockCoins);
      setGlobalData(getMockGlobal(mockCoins));
      setLastUpdated(new Date());
      setError(null);
      setLoading(false);
      return;
    }
    try {
      const [coinsRes, globalRes] = await Promise.all([
        fetch(
          `${COINGECKO_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h`
        ),
        fetch(`${COINGECKO_BASE}/global`),
      ]);

      if (!coinsRes.ok || !globalRes.ok) {
        throw new Error("Falha ao buscar dados");
      }

      const coinsData = await coinsRes.json();
      const globalJson = await globalRes.json();

      setCoins(coinsData);
      setGlobalData(globalJson.data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError("Erro ao carregar dados. Tentando novamente...");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, REFRESH_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData]);

  return { coins, globalData, loading, lastUpdated, error, refetch: fetchData };
}

export function useCoinChart(coinId: string, days: string) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const fetchChart = async () => {
      if (IS_DEMO) {
        setChartData(getMockChart(coinId, days));
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(
          `${COINGECKO_BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
        );
        if (!res.ok) throw new Error("Chart fetch failed");
        const data = await res.json();
        if (!cancelled) {
          setChartData(
            data.prices.map(([timestamp, price]: [number, number]) => ({
              timestamp,
              price,
            }))
          );
        }
      } catch (err) {
        console.error("Chart error:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchChart();
    return () => { cancelled = true; };
  }, [coinId, days]);

  return { chartData, loading };
}

export function formatCurrency(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  if (value >= 1) return `$${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return `$${value.toFixed(6)}`;
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}
