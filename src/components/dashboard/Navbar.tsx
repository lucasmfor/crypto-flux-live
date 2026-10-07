import { useState, useEffect } from "react";
import { Activity } from "lucide-react";
import { IS_DEMO } from "@/demo/mockMarket";

export function Navbar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">
            <span className="text-primary glow-green">Crypto</span>
            <span className="text-foreground">Dash</span>
          </span>
          {IS_DEMO && (
            <span className="demo-tag ml-2 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-wider">
              DADOS FICTÍCIOS
            </span>
          )}
        </div>
        <div className="font-mono text-sm text-muted-foreground">
          {time.toLocaleDateString("pt-BR", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}{" "}
          <span className="text-primary">
            {time.toLocaleTimeString("pt-BR")}
          </span>
        </div>
      </div>
    </nav>
  );
}
