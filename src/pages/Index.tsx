import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import { CheckCircle, TrendingUp, Shield, Clock, Calculator, FileText } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const featuredBroker = brokers.find(b => b.featured);
  const otherBrokers = brokers.filter(b => !b.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center py-24 md:py-32"
        style={{ 
          backgroundImage: `linear-gradient(135deg, rgba(13, 71, 161, 0.95), rgba(0, 151, 167, 0.9)), url(${heroBg})`
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl text-white">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              #1 Synthetic Indices Resource
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find the Best Synthetic Indices Brokers Worldwide
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Discover trusted platforms for trading synthetic indices. Explore expert insights, transparent comparisons, and tools to help you make informed trading decisions.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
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
                <div className="font-bold text-lg">1:1000</div>
                <div className="text-sm text-white/80">Max Leverage</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="deriv" asChild>
                <Link to="/broker/deriv">View Deriv Review</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" asChild>
                <Link to="/compare">Compare All Brokers</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Broker - Deriv */}
      {featuredBroker && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-[hsl(var(--deriv))] text-white">Recommended Broker</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Trade Synthetic Indices with Deriv?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Deriv is recognized as one of the top platforms for synthetic indices trading, offering 24/7 markets and innovative tools.
              </p>
            </div>

            <Card className="max-w-4xl mx-auto shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{featuredBroker.logo}</div>
                    <div>
                      <CardTitle className="text-2xl">{featuredBroker.name}</CardTitle>
                      <CardDescription className="text-lg">
                        ⭐ {featuredBroker.rating}/5.0 Rating
                      </CardDescription>
                    </div>
                  </div>
                  <Button variant="deriv" size="lg" asChild>
                    <a href={featuredBroker.website} target="_blank" rel="noopener noreferrer">
                      Visit Deriv
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Min Deposit</div>
                    <div className="font-bold text-lg">{featuredBroker.minDeposit}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Spread From</div>
                    <div className="font-bold text-lg">{featuredBroker.spreadFrom}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Max Leverage</div>
                    <div className="font-bold text-lg">{featuredBroker.leverage}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Key Advantages:</h4>
                  <div className="grid md:grid-cols-2 gap-2">
                    {featuredBroker.pros.slice(0, 6).map((pro, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{pro}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featuredBroker.platforms.map((platform) => (
                    <Badge key={platform} variant="secondary">{platform}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Other Brokers Comparison */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Compare Top Synthetic Indices Brokers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how other leading brokers stack up for synthetic indices trading
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {otherBrokers.map((broker) => (
              <Card key={broker.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-2">{broker.logo}</div>
                  <CardTitle>{broker.name}</CardTitle>
                  <CardDescription>⭐ {broker.rating}/5.0</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Min Deposit:</span>
                      <span className="font-semibold">{broker.minDeposit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Spread From:</span>
                      <span className="font-semibold">{broker.spreadFrom}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Leverage:</span>
                      <span className="font-semibold">{broker.leverage}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={`/broker/${broker.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link to="/compare">Full Comparison Table</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Tools & Resources */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trading Tools & Resources</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Essential tools and guides to enhance your synthetic indices trading
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calculator className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle>Pip Calculator</CardTitle>
                <CardDescription>
                  Calculate pip values and profit/loss for synthetic indices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/calculator">Use Calculator</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle>Trading Guides</CardTitle>
                <CardDescription>
                  Learn about synthetic indices and trading strategies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/blog">Read Guides</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle>Broker Reviews</CardTitle>
                <CardDescription>
                  In-depth analysis of all synthetic indices brokers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/brokers">View Reviews</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
