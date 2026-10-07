import { useState } from "react";
import { useCryptoData } from "@/hooks/useCryptoData";
import { Navbar } from "@/components/dashboard/Navbar";
import { LiveTicker } from "@/components/dashboard/LiveTicker";
import { GlobalStats } from "@/components/dashboard/GlobalStats";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { MarketCards } from "@/components/dashboard/MarketCards";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { TopGainersLosers } from "@/components/dashboard/TopGainersLosers";
import { FearGreedIndex } from "@/components/dashboard/FearGreedIndex";
import { StatusBar } from "@/components/dashboard/StatusBar";
import { DemoBanner } from "@/demo/DemoBanner";
import { IS_DEMO } from "@/demo/mockMarket";

const Index = () => {
  const { coins, globalData, loading, lastUpdated, error } = useCryptoData();
  const [selectedCoinId, setSelectedCoinId] = useState("bitcoin");

  const btc = coins.find((c) => c.id === "bitcoin");
  const selectedCoin = coins.find((c) => c.id === selectedCoinId);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="font-mono text-sm text-muted-foreground">Carregando dados do mercado...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {IS_DEMO && <DemoBanner />}
      <Navbar />
      <LiveTicker coins={coins} />

      <main className="container space-y-6 py-6">
        <StatusBar lastUpdated={lastUpdated} error={error} />
        <GlobalStats data={globalData} />
        {btc && <HeroBanner coin={btc} />}
        <MarketCards
          coins={coins}
          onSelectCoin={setSelectedCoinId}
          selectedCoinId={selectedCoinId}
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PriceChart coin={selectedCoin} />
          </div>
          <div>
            <FearGreedIndex />
          </div>
        </div>
        <TopGainersLosers coins={coins} />
      </main>

      <footer className="border-t border-border py-6 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          {IS_DEMO
            ? "CryptoDash · demonstração de portfólio • Todas as cotações são fictícias, geradas no navegador"
            : `CryptoDash © ${new Date().getFullYear()} • Dados fornecidos por CoinGecko`}
        </p>
      </footer>
    </div>
  );
};

export default Index;
