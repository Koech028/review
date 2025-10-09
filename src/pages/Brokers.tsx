import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import { CheckCircle } from "lucide-react";

const Brokers = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Synthetic Indices Broker Reviews</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive reviews of the top brokers offering synthetic indices trading. Compare features, spreads, platforms, and more.
          </p>
        </div>

        <div className="space-y-8">
          {brokers.map((broker) => (
            <Card key={broker.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 p-6">
                {/* Logo & Rating */}
                <div className="flex md:flex-col items-center md:items-start gap-4">
                  <div className="text-6xl">{broker.logo}</div>
                  <div className="text-center md:text-left">
                    <div className="text-2xl font-bold text-primary mb-1">⭐ {broker.rating}</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{broker.name}</h2>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {broker.featured && (
                          <Badge className="bg-[hsl(var(--deriv))] text-white">Recommended</Badge>
                        )}
                        {broker.syntheticIndices && (
                          <Badge variant="secondary">Synthetic Indices</Badge>
                        )}
                        {broker.regulators.slice(0, 2).map((reg) => (
                          <Badge key={reg} variant="outline">{reg}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 line-clamp-2">{broker.overview}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Min Deposit</div>
                      <div className="font-bold">{broker.minDeposit}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Spread From</div>
                      <div className="font-bold">{broker.spreadFrom}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Max Leverage</div>
                      <div className="font-bold">{broker.leverage}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Platforms</div>
                      <div className="font-bold">{broker.platforms.length}+</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">Key Advantages:</h4>
                    <div className="grid md:grid-cols-2 gap-1">
                      {broker.pros.slice(0, 4).map((pro, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{pro}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex md:flex-col gap-3">
                  <Button 
                    variant={broker.featured ? "deriv" : "default"}
                    className="flex-1 md:flex-none"
                    asChild
                  >
                    <Link to={`/broker/${broker.id}`}>Full Review</Link>
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1 md:flex-none"
                    asChild
                  >
                    <a href={broker.website} target="_blank" rel="noopener noreferrer">
                      Visit Broker
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-muted/30">
            <CardHeader>
              <CardTitle>Ready to Compare?</CardTitle>
              <CardDescription>
                View all brokers side-by-side in our comprehensive comparison table
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" asChild>
                <Link to="/compare">Compare All Brokers</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Brokers;