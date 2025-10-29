import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calculator as CalcIcon, TrendingUp, DollarSign } from "lucide-react";

const Calculator = () => {
  const [contractSize, setContractSize] = useState<string>("1");
  const [entryPrice, setEntryPrice] = useState<string>("");
  const [exitPrice, setExitPrice] = useState<string>("");
  const [instrument, setInstrument] = useState<string>("volatility-75");
  const [result, setResult] = useState<{ pipValue: number; profitLoss: number; pips: number } | null>(null);

  const instruments = [
    { value: "volatility-10", label: "Volatility 10 Index", pipValue: 0.01 },
    { value: "volatility-25", label: "Volatility 25 Index", pipValue: 0.01 },
    { value: "volatility-50", label: "Volatility 50 Index", pipValue: 0.01 },
    { value: "volatility-75", label: "Volatility 75 Index", pipValue: 0.01 },
    { value: "volatility-100", label: "Volatility 100 Index", pipValue: 0.01 },
    { value: "crash-500", label: "Crash 500 Index", pipValue: 0.01 },
    { value: "crash-1000", label: "Crash 1000 Index", pipValue: 0.01 },
    { value: "boom-500", label: "Boom 500 Index", pipValue: 0.01 },
    { value: "boom-1000", label: "Boom 1000 Index", pipValue: 0.01 },
  ];

  const calculatePipValue = () => {
    const selectedInstrument = instruments.find(i => i.value === instrument);
    if (!selectedInstrument || !contractSize || !entryPrice || !exitPrice) {
      return;
    }

    const contract = parseFloat(contractSize);
    const entry = parseFloat(entryPrice);
    const exit = parseFloat(exitPrice);

    const pipDifference = (exit - entry) * 100; // Convert to pips
    const pipValue = selectedInstrument.pipValue * contract;
    const profitLoss = pipDifference * pipValue * contract;

    setResult({
      pipValue: pipValue,
      profitLoss: profitLoss,
      pips: Math.abs(pipDifference)
    });
  };

  const resetCalculator = () => {
    setContractSize("1");
    setEntryPrice("");
    setExitPrice("");
    setInstrument("volatility-75");
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <CalcIcon className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Synthetic Indices Pip Calculator</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Calculate pip values and potential profit/loss for your synthetic indices trades. Essential tool for risk management.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Calculator Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Calculate Pip Value</CardTitle>
              <CardDescription>
                Enter your trade details to calculate pip value and profit/loss
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="instrument">Synthetic Index Instrument</Label>
                <Select value={instrument} onValueChange={setInstrument}>
                  <SelectTrigger id="instrument">
                    <SelectValue placeholder="Select instrument" />
                  </SelectTrigger>
                  <SelectContent>
                    {instruments.map((inst) => (
                      <SelectItem key={inst.value} value={inst.value}>
                        {inst.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contractSize">Contract Size (Lots)</Label>
                <Input
                  id="contractSize"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 1.0"
                  value={contractSize}
                  onChange={(e) => setContractSize(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="entryPrice">Entry Price</Label>
                <Input
                  id="entryPrice"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 1234.56"
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="exitPrice">Exit Price</Label>
                <Input
                  id="exitPrice"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 1256.78"
                  value={exitPrice}
                  onChange={(e) => setExitPrice(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={calculatePipValue} className="flex-1">
                  Calculate
                </Button>
                <Button onClick={resetCalculator} variant="outline">
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {result ? (
              <>
                <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Calculation Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-card rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Pip Value</div>
                      <div className="text-3xl font-bold">${result.pipValue.toFixed(2)}</div>
                    </div>

                    <div className="p-4 bg-card rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Pip Difference</div>
                      <div className="text-3xl font-bold">{result.pips.toFixed(2)} pips</div>
                    </div>

                    <div className={`p-4 rounded-lg ${result.profitLoss >= 0 ? 'bg-[hsl(var(--success))]/10' : 'bg-destructive/10'}`}>
                      <div className="text-sm text-muted-foreground mb-1">
                        {result.profitLoss >= 0 ? 'Potential Profit' : 'Potential Loss'}
                      </div>
                      <div className={`text-3xl font-bold ${result.profitLoss >= 0 ? 'text-[hsl(var(--success))]' : 'text-destructive'}`}>
                        {result.profitLoss >= 0 ? '+' : ''}{result.profitLoss.toFixed(2)} USD
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Trade with Deriv
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Start trading synthetic indices with Deriv - the leading platform for 24/7 synthetic markets with tight spreads and excellent tools.
                    </p>
                    <Button variant="deriv" className="w-full" asChild>
                      <a href="https://track.deriv.com/_MlxnNQr550a2vdm9PpHVCmNd7ZgqdRLk/1/ " target="_blank" rel="noopener noreferrer">
                        Open Deriv Account
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <CalcIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Calculate</h3>
                  <p className="text-muted-foreground">
                    Fill in the form to calculate your pip value and potential profit/loss
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Info Sections - Now properly separated */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12">
          {/* How to Use Section */}
          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <strong>Select Instrument:</strong> Choose the synthetic index you're trading
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <strong>Enter Contract Size:</strong> Input your lot size (e.g., 1.0 for one standard lot)
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <strong>Set Entry Price:</strong> The price at which you entered the trade
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    4
                  </div>
                  <div>
                    <strong>Set Exit Price:</strong> Your target exit price or current market price
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    5
                  </div>
                  <div>
                    <strong>Calculate:</strong> Click calculate to see your pip value and profit/loss
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Understanding Pip Values Section */}
          <Card>
            <CardHeader>
              <CardTitle>Understanding Pip Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                A pip (percentage in point) is the smallest price movement in the trading of synthetic indices. Understanding pip values is crucial for effective risk management and position sizing.
              </p>
              <p>
                For synthetic indices, a pip is typically the second decimal place (0.01). The pip value varies based on your contract size and the instrument you're trading.
              </p>
              <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <p className="text-sm font-medium">
                  <strong>Pro Tip:</strong> Always calculate your pip value before entering a trade to understand your potential profit or loss per pip movement. This helps you manage risk effectively and set appropriate stop-loss and take-profit levels.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Calculator;