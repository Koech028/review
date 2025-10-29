import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import { CheckCircle, XCircle } from "lucide-react";

const Compare = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Broker Comparison Table</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compare all synthetic indices brokers side-by-side. See the differences in spreads, platforms, regulation, and features.
          </p>
        </div>

        {/* Mobile View - Cards */}
        <div className="md:hidden space-y-6 mb-12">
          {brokers.map((broker) => (
            <Card key={broker.id}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 flex items-center justify-center">
                    <img
                      src={broker.logo}
                      alt={`${broker.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <CardTitle>{broker.name}</CardTitle>
                    <div className="text-sm text-muted-foreground">⭐ {broker.rating}/5.0</div>
                  </div>
                </div>
                {broker.featured && (
                  <Badge className="bg-[hsl(var(--deriv))] text-white w-fit">Recommended</Badge>
                )}
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Min Deposit</span>
                  <span className="font-semibold">{broker.minDeposit}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Spread From</span>
                  <span className="font-semibold">{broker.spreadFrom}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Max Leverage</span>
                  <span className="font-semibold">{broker.leverage}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Platforms</span>
                  <span className="font-semibold text-right">{broker.platforms.join(", ")}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Regulation</span>
                  <span className="font-semibold text-right">{broker.regulators.join(", ")}</span>
                </div>
                <div className="pt-3">
                  <Button variant={broker.featured ? "deriv" : "default"} className="w-full" asChild>
                    <Link to={`/broker/${broker.id}`}>View Full Review</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop View - Table */}
        <div className="hidden md:block overflow-x-auto">
          <div className="min-w-[1000px]">
            <div className="grid grid-cols-6 gap-4 mb-4">
              {/* Header */}
              <div className="font-semibold text-muted-foreground">Broker</div>
              <div className="font-semibold text-muted-foreground">Rating & Features</div>
              <div className="font-semibold text-muted-foreground">Trading Costs</div>
              <div className="font-semibold text-muted-foreground">Platforms</div>
              <div className="font-semibold text-muted-foreground">Regulation</div>
              <div className="font-semibold text-muted-foreground">Actions</div>

              {/* Rows */}
              {brokers.map((broker) => (
                <>
                  <Card
                    key={`${broker.id}-name`}
                    className={broker.featured ? "border-[hsl(var(--deriv))] border-2" : ""}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 flex items-center justify-center">
                          <img
                            src={broker.logo}
                            alt={`${broker.name} logo`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="font-bold">{broker.name}</div>
                          {broker.featured && (
                            <Badge className="bg-[hsl(var(--deriv))] text-white text-xs mt-1">
                              Recommended
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card key={`${broker.id}-rating`}>
                    <CardContent className="p-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary">⭐ {broker.rating}</span>
                      </div>
                      {broker.syntheticIndices ? (
                        <div className="flex items-center gap-1 text-sm">
                          <CheckCircle className="w-4 h-4 text-[hsl(var(--success))]" />
                          <span>Synthetic Indices</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-sm">
                          <XCircle className="w-4 h-4 text-destructive" />
                          <span>No Synthetics</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card key={`${broker.id}-costs`}>
                    <CardContent className="p-4 space-y-2 text-sm">
                      <div>
                        <div className="text-muted-foreground text-xs">Min Deposit</div>
                        <div className="font-semibold">{broker.minDeposit}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground text-xs">Spread From</div>
                        <div className="font-semibold">{broker.spreadFrom}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground text-xs">Leverage</div>
                        <div className="font-semibold">{broker.leverage}</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card key={`${broker.id}-platforms`}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {broker.platforms.slice(0, 3).map((platform) => (
                          <Badge key={platform} variant="secondary" className="text-xs">
                            {platform}
                          </Badge>
                        ))}
                        {broker.platforms.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{broker.platforms.length - 3}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card key={`${broker.id}-regulation`}>
                    <CardContent className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {broker.regulators.map((reg) => (
                          <Badge key={reg} variant="outline" className="text-xs">
                            {reg}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card key={`${broker.id}-actions`}>
                    <CardContent className="p-4 space-y-2">
                      <Button
                        size="sm"
                        variant={broker.featured ? "deriv" : "default"}
                        className="w-full"
                        asChild
                      >
                        <Link to={`/broker/${broker.id}`}>Review</Link>
                      </Button>
                      <Button size="sm" variant="outline" className="w-full" asChild>
                        <a href={broker.website} target="_blank" rel="noopener noreferrer">
                          Visit Broker
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </>
              ))}
            </div>
          </div>
        </div>

        <Card className="mt-12 max-w-3xl mx-auto bg-gradient-to-r from-primary/10 to-primary/5">
          <CardHeader>
            <CardTitle className="text-center">Why Deriv Stands Out for Synthetic Indices</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                <span>100+ synthetic assets available for 24/7 trading</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                <span>Lowest minimum deposit at just $5 to get started</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                <span>Proprietary platforms plus MT5 for flexibility</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                <span>20+ years of experience in synthetic markets</span>
              </li>
            </ul>
            <Button size="lg" variant="deriv" className="w-full" asChild>
              <a
                href="https://track.deriv.com/_MlxnNQr550a2vdm9PpHVCmNd7ZgqdRLk/1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Trading with Deriv
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Compare;
