import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import { CheckCircle, XCircle, ExternalLink, ArrowLeft } from "lucide-react";

const BrokerDetail = () => {
  const { brokerId } = useParams();
  const broker = brokers.find(b => b.id === brokerId);

  if (!broker) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Broker Not Found</h1>
            <Button asChild>
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/brokers">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Brokers
          </Link>
        </Button>

        {/* Header */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="text-6xl">{broker.logo}</div>
              <div>
                <h1 className="text-4xl font-bold mb-2">{broker.name} Review</h1>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="text-2xl font-bold text-primary">⭐ {broker.rating}/5.0</div>
                  {broker.featured && (
                    <Badge variant="default" className="bg-[hsl(var(--deriv))]">Recommended</Badge>
                  )}
                  {broker.syntheticIndices && (
                    <Badge variant="secondary">Synthetic Indices</Badge>
                  )}
                </div>
              </div>
            </div>
            <Button 
              variant={broker.featured ? "deriv" : "default"} 
              size="lg" 
              asChild
              className="w-full md:w-auto"
            >
              <a href={broker.website} target="_blank" rel="noopener noreferrer">
                Visit {broker.name}
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Min Deposit</CardDescription>
              <CardTitle className="text-2xl">{broker.minDeposit}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Spread From</CardDescription>
              <CardTitle className="text-2xl">{broker.spreadFrom}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Max Leverage</CardDescription>
              <CardTitle className="text-2xl">{broker.leverage}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Rating</CardDescription>
              <CardTitle className="text-2xl">⭐ {broker.rating}/5</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{broker.overview}</p>
              </CardContent>
            </Card>

            {/* Pros & Cons */}
            <Card>
              <CardHeader>
                <CardTitle>Pros & Cons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-[hsl(var(--success))]">Advantages</h4>
                    <ul className="space-y-2">
                      {broker.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-destructive">Disadvantages</h4>
                    <ul className="space-y-2">
                      {broker.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trading Platforms */}
            <Card>
              <CardHeader>
                <CardTitle>Trading Platforms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {broker.platforms.map((platform) => (
                    <Badge key={platform} variant="secondary" className="text-base py-1 px-3">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Assets Available */}
            <Card>
              <CardHeader>
                <CardTitle>Assets Available</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {broker.assets.map((asset) => (
                    <Badge key={asset} variant="outline" className="text-base py-1 px-3">
                      {asset}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle>Start Trading Now</CardTitle>
                <CardDescription>
                  Open your account with {broker.name} today
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant={broker.featured ? "deriv" : "default"}
                  size="lg" 
                  className="w-full mb-4"
                  asChild
                >
                  <a href={broker.website} target="_blank" rel="noopener noreferrer">
                    Open Free Account
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  CFDs are complex instruments and come with a high risk of losing money
                </p>
              </CardContent>
            </Card>

            {/* Key Info */}
            <Card>
              <CardHeader>
                <CardTitle>Key Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium mb-1">Regulation</div>
                  <div className="flex flex-wrap gap-1">
                    {broker.regulators.map((reg) => (
                      <Badge key={reg} variant="secondary" className="text-xs">{reg}</Badge>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Account Types</div>
                  <div className="text-sm text-muted-foreground">
                    {broker.accountTypes.join(", ")}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Deposit Methods</div>
                  <div className="text-sm text-muted-foreground">
                    {broker.depositMethods.join(", ")}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Customer Support</div>
                  <div className="text-sm text-muted-foreground">
                    {broker.customerSupport}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compare */}
            <Card>
              <CardHeader>
                <CardTitle>Compare Brokers</CardTitle>
                <CardDescription>
                  See how {broker.name} compares to others
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/compare">View Comparison</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrokerDetail;