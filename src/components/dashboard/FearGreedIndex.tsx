import { useState, useEffect } from "react";
import { IS_DEMO, getMockFearGreed } from "@/demo/mockMarket";

interface FearGreedResponse {
  data: Array<{
    value: string;
    value_classification: string;
  }>;
}

const CLASSIFICATIONS: Record<string, string> = {
  "Extreme Fear": "Medo Extremo",
  "Fear": "Medo",
  "Neutral": "Neutro",
  "Greed": "Ganância",
  "Extreme Greed": "Ganância Extrema",
};

export function FearGreedIndex() {
  const [value, setValue] = useState<number>(50);
  const [label, setLabel] = useState("Neutro");

  useEffect(() => {
    const fetchFearGreed = async () => {
      if (IS_DEMO) {
        const mock = getMockFearGreed();
        setValue(mock.value);
        setLabel(mock.label);
        return;
      }
      try {
        const res = await fetch("https://api.alternative.me/fng/?limit=1");
        const data: FearGreedResponse = await res.json();
        const entry = data.data[0];
        setValue(parseInt(entry.value));
        setLabel(CLASSIFICATIONS[entry.value_classification] ?? entry.value_classification);
      } catch {
        // Keep defaults
      }
    };
    fetchFearGreed();
  }, []);

  const getColor = (v: number) => {
    if (v <= 25) return "hsl(0,85%,55%)";
    if (v <= 45) return "hsl(30,90%,55%)";
    if (v <= 55) return "hsl(45,100%,55%)";
    if (v <= 75) return "hsl(100,70%,50%)";
    return "hsl(160,100%,45%)";
  };

  const rotation = (value / 100) * 180 - 90;
  const color = getColor(value);

  return (
    <div className="rounded-xl bg-card p-6 card-glow flex flex-col items-center">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Índice de Medo & Ganância</h3>

      <div className="relative h-28 w-56">
        {/* Gauge background */}
        <svg viewBox="0 0 200 110" className="w-full h-full">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="hsl(220,14%,18%)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Colored segments */}
          <path d="M 20 100 A 80 80 0 0 1 56 40" fill="none" stroke="hsl(0,85%,55%)" strokeWidth="16" strokeLinecap="round" />
          <path d="M 56 40 A 80 80 0 0 1 100 20" fill="none" stroke="hsl(30,90%,55%)" strokeWidth="16" strokeLinecap="round" />
          <path d="M 100 20 A 80 80 0 0 1 144 40" fill="none" stroke="hsl(45,100%,55%)" strokeWidth="16" strokeLinecap="round" />
          <path d="M 144 40 A 80 80 0 0 1 180 100" fill="none" stroke="hsl(160,100%,45%)" strokeWidth="16" strokeLinecap="round" />
          {/* Needle */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="35"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${rotation}, 100, 100)`}
          />
          <circle cx="100" cy="100" r="6" fill={color} />
        </svg>
      </div>

      <div className="mt-2 text-center">
        <p className="font-mono text-3xl font-black" style={{ color }}>{value}</p>
        <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
