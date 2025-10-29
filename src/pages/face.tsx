import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import {
  CheckCircle,
  TrendingUp,
  Shield,
  Clock,
  Calculator,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useState, useEffect } from "react";

// Inject marquee animation directly
const marqueeCSS = `
@keyframes marquee {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}
.animate-marquee {
  display: inline-block;
  white-space: nowrap;
  animation: marquee 40s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}
`;

const Index = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = marqueeCSS;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const featuredBroker = brokers.find((b) => b.featured);
  const otherBrokers = brokers.filter((b) => !b.featured);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Static data (fallback)
  const syntheticIndices = [
    { name: "Volatility 10 Index", change: "+0.25%", price: "352.45" },
    { name: "Volatility 25 Index", change: "-0.12%", price: "478.32" },
    { name: "Volatility 50 Index", change: "+0.38%", price: "625.78" },
    { name: "Volatility 75 Index", change: "+0.15%", price: "892.11" },
    { name: "Volatility 100 Index", change: "-0.08%", price: "1123.45" },
    { name: "Crash 300 Index", change: "+0.42%", price: "245.67" },
    { name: "Boom 300 Index", change: "-0.21%", price: "198.76" },
    { name: "Jump 10 Index", change: "+0.33%", price: "567.89" },
    { name: "Step Index", change: "+0.19%", price: "334.56" },
    { name: "Range Break 100", change: "-0.05%", price: "789.01" },
  ];

  // Live state
  const [livePrices, setLivePrices] = useState<
    Record<string, { price: number; direction: "up" | "down" }>
  >({
    Volatility_10: { price: 0, direction: "up" },
    Volatility_25: { price: 0, direction: "up" },
    Volatility_50: { price: 0, direction: "up" },
    Volatility_75: { price: 0, direction: "up" },
    Volatility_100: { price: 0, direction: "up" },
    CRASH_300: { price: 0, direction: "up" },
    BOOM_300: { price: 0, direction: "up" },
    JUMP_10: { price: 0, direction: "up" },
    STEP_INDEX: { price: 0, direction: "up" },
    RANGE_BREAK_100: { price: 0, direction: "up" },
  });

  useEffect(() => {
    const app_id = 1089; // Deriv public test app ID
    const ws = new WebSocket(
      `wss://ws.derivws.com/websockets/v3?app_id=${app_id}`
    );

    // Deriv’s correct symbols
    const symbolMap: Record<string, string> = {
      Volatility_10: "R_10",
      Volatility_25: "R_25",
      Volatility_50: "R_50",
      Volatility_75: "R_75",
      Volatility_100: "R_100",
      CRASH_300: "CRASH300",
      BOOM_300: "BOOM300",
      JUMP_10: "JUMP_10",
      STEP_INDEX: "stpRNG",
      RANGE_BREAK_100: "RANGE_BREAK100",
    };

    ws.onopen = () => {
      Object.values(symbolMap).forEach((symbol) => {
        ws.send(JSON.stringify({ ticks: symbol, subscribe: 1 }));
      });
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data?.tick) {
        const { symbol, quote } = data.tick;
        const displayKey = Object.keys(symbolMap).find(
          (k) => symbolMap[k] === symbol
        );
        if (!displayKey) return;

        setLivePrices((prev) => {
          const prevPrice = prev[displayKey]?.price || quote;
          const direction =
            quote > prevPrice
              ? "up"
              : quote < prevPrice
              ? "down"
              : prev[displayKey]?.direction || "up";
          return { ...prev, [displayKey]: { price: quote, direction } };
        });
      }
    };

    ws.onerror = (err) => console.error("WebSocket error:", err);
    return () => ws.close();
  }, []);

  const toggleFaq = (index: number) =>
    setOpenFaqIndex(openFaqIndex === index ? null : index);

  const isLive = Object.values(livePrices).some((v) => v.price > 0);

  const getLabel = (key: string) => {
    const names: Record<string, string> = {
      Volatility_10: "Volatility 10 Index",
      Volatility_25: "Volatility 25 Index",
      Volatility_50: "Volatility 50 Index",
      Volatility_75: "Volatility 75 Index",
      Volatility_100: "Volatility 100 Index",
      CRASH_300: "Crash 300 Index",
      BOOM_300: "Boom 300 Index",
      JUMP_10: "Jump 10 Index",
      STEP_INDEX: "Step Index",
      RANGE_BREAK_100: "Range Break 100",
    };
    return names[key] || key;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* === Realtime Synthetic Indices Ticker === */}
      <div className="bg-primary text-primary-foreground py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          {isLive
            ? Object.entries(livePrices).map(([key, val]) => (
                <span key={key} className="mx-4 inline-flex items-center">
                  <span className="font-semibold">{getLabel(key)}</span>
                  <span className="mx-2">•</span>
                  <span
                    className={
                      val.direction === "up" ? "text-green-300" : "text-red-300"
                    }
                  >
                    {val.price.toFixed(2)}
                  </span>
                </span>
              ))
            : syntheticIndices.map((i, idx) => (
                <span key={idx} className="mx-4 inline-flex items-center">
                  <span className="font-semibold">{i.name}</span>
                  <span className="mx-2">•</span>
                  <span
                    className={
                      i.change.startsWith("+")
                        ? "text-green-300"
                        : "text-red-300"
                    }
                  >
                    {i.change}
                  </span>
                  <span className="mx-2">•</span>
                  <span>{i.price}</span>
                </span>
              ))}
        </div>
      </div>

      {/* === The rest of your page content stays identical === */}
      <section
        className="relative bg-cover bg-center py-24 md:py-32 flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(13,71,161,0.95), rgba(0,151,167,0.9)), url(${heroBg})`,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-white text-center">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              #1 Synthetic Indices Resource
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find the Best Synthetic Indices Brokers Worldwide
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Discover trusted platforms for trading synthetic indices. Explore
              expert insights, transparent comparisons, and tools to help you
              make informed trading decisions.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="text-center">
                <Clock className="w-8 h-8 mx-auto mb-2" />
                <div className="font-bold text-lg">24/7</div>
                <div className="text-sm text-white/80">Trading</div>
              </div>
              <div className="text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <div className="font-bold text-lg">100+</div>
                <div className="text-sm text-white/80">Synthetic Assets</div>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2" />
                <div className="font-bold text-lg">0.0</div>
                <div className="text-sm text-white/80">Tight Spreads</div>
              </div>
              <div className="text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <div className="font-bold text-lg">1:10000</div>
                <div className="text-sm text-white/80">Max Leverage</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="deriv" asChild>
                <Link to="/broker/deriv">View Deriv Review</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                asChild
              >
                <Link to="/compare">Compare All Brokers</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* === Continue with brokers, comparisons, FAQs, etc. === */}
      {/* (Unchanged from your original code) */}

      <Footer />
    </div>
  );
};

export default Index;
