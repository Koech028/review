// src/components/SyntheticTicker.tsx
import { useEffect, useState } from "react";

/**
 * Real-time Synthetic Indices ticker using Deriv's free WebSocket API.
 * Fetches all synthetic indices, subscribes to live ticks,
 * and scrolls smoothly across the screen.
 */
const SyntheticTicker = () => {
  const [livePrices, setLivePrices] = useState<Record<string, { price: number; direction: "up" | "down" }>>({});
  const [symbols, setSymbols] = useState<string[]>([]);

  useEffect(() => {
    const app_id = 1089; // Deriv public test app_id
    const ws = new WebSocket(`wss://ws.derivws.com/websockets/v3?app_id=${app_id}`);

    ws.onopen = () => {
      // Step 1: Request all active synthetic indices
      ws.send(
        JSON.stringify({
          active_symbols: "brief",
          product_type: "synthetic_index",
        })
      );
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);

      // Step 2: Receive list of all synthetic symbols
      if (data.active_symbols) {
        const allSymbols = data.active_symbols.map((s: any) => s.symbol);
        setSymbols(allSymbols);

        // Step 3: Subscribe to each symbol for live price updates
        allSymbols.forEach((symbol: string) => {
          ws.send(JSON.stringify({ ticks: symbol, subscribe: 1 }));
        });
      }

      // Step 4: Handle live tick updates
      if (data.tick) {
        const { symbol, quote } = data.tick;
        setLivePrices((prev) => {
          const prevPrice = prev[symbol]?.price || quote;
          const direction = quote > prevPrice ? "up" : "down";
          return { ...prev, [symbol]: { price: quote, direction } };
        });
      }
    };

    return () => ws.close();
  }, []);

  // Inline CSS for marquee effect (self-contained)
  const style = `
    @keyframes marquee {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }
    .animate-marquee {
      animation: marquee 25s linear infinite;
      display: inline-block;
      white-space: nowrap;
    }
    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `;

  return (
    <>
      {/* Inject local CSS so no external file edits needed */}
      <style>{style}</style>

      {/* Real-time Synthetic Indices Marquee */}
      <div className="bg-primary text-primary-foreground py-2 overflow-hidden">
        <div className="animate-marquee">
          {symbols.map((symbol) => {
            const data = livePrices[symbol];
            return data ? (
              <span key={symbol} className="mx-6 inline-flex items-center">
                <span className="font-semibold">{symbol}</span>
                <span className="mx-2">•</span>
                <span
                  className={data.direction === "up" ? "text-green-300" : "text-red-300"}
                >
                  {data.price.toFixed(2)}
                </span>
              </span>
            ) : null;
          })}
        </div>
      </div>
    </>
  );
};

export default SyntheticTicker;
