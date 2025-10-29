import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { brokers } from "@/data/brokers";
import { CheckCircle, Star, Shield, Globe, Monitor, TrendingUp, CreditCard, Zap } from "lucide-react";

const BrokerDetails = () => {
  const { brokerId } = useParams();
  const broker = brokers.find((b) => b.id === brokerId);

  if (!broker) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <h1 className="text-2xl font-bold text-muted-foreground">Broker not found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  const isDeriv = broker.name.toLowerCase().includes("deriv");

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div
        className={`container mx-auto px-4 py-6 transition-all ${
          isDeriv
            ? "border-4 border-[hsl(var(--deriv))] shadow-[0_0_20px_rgba(255,0,0,0.3)] rounded-xl"
            : ""
        }`}
      >
        {/* Enhanced Header Section - Better Space Utilization */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 mb-8">
          {/* Logo and Basic Info */}
          <div className="flex-shrink-0 text-center lg:text-left">
            <img
              src={broker.logo}
              alt={`${broker.name} logo`}
              className="w-28 h-28 md:w-36 md:h-36 object-contain mx-auto lg:mx-0"
            />
            <div className="flex items-center justify-center lg:justify-start gap-2 mt-4">
              <div className="flex items-center gap-1 bg-muted px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-sm">{broker.rating}</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {broker.regulators.length} Regulations
              </Badge>
            </div>
          </div>

          {/* Main Info and Quick Stats */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{broker.name}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-3xl">
              {broker.overview}
            </p>
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <CreditCard className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-xs text-muted-foreground">Min Deposit</div>
                <div className="font-bold text-lg">{broker.minDeposit}</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="text-xs text-muted-foreground">Spread From</div>
                <div className="font-bold text-lg">{broker.spreadFrom}</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <Zap className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <div className="text-xs text-muted-foreground">Max Leverage</div>
                <div className="font-bold text-lg">{broker.leverage}</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <Monitor className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <div className="text-xs text-muted-foreground">Platforms</div>
                <div className="font-bold text-lg">{broker.platforms.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Features Grid - Full Information Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {/* Regulation Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg">Regulation & Licenses</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {broker.regulators.map((regulator, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-100">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-green-800">{regulator}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Account Types Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-lg">Account Types</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {broker.accountTypes.map((account, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-blue-800">{account}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trading Platforms Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg">Trading Platforms</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {broker.platforms.map((platform, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 border border-purple-100">
                    <CheckCircle className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-purple-800">{platform}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Restricted Countries Card */}
          <Card className="xl:col-span-3">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-red-600" />
                <CardTitle className="text-lg">Restricted Countries</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {broker.restrictedCountries && broker.restrictedCountries.length > 0 ? (
                  broker.restrictedCountries.map((country, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-100">
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-red-800">{country}</span>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-100">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-800">No country restrictions</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assets Section */}
        <section className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Available Trading Assets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {broker.assets.map((asset, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm">{asset}</span>
                  </div>
                ))}
              </div>
              
              {/* Synthetic Indices */}
              {broker.syntheticIndicesAvailable && broker.syntheticIndicesAvailable.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-lg font-semibold mb-4 text-primary flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Available Synthetic Indices
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {broker.syntheticIndicesAvailable.map((index, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
                        <Zap className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-primary font-medium">{index}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Pros Section */}
        <section className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Key Advantages & Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {broker.pros.map((pro, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-100">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm leading-relaxed text-green-800">{pro}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Button 
            size="lg" 
            variant={isDeriv ? "deriv" : "default"} 
            className="flex-1 sm:flex-none px-8" 
            asChild
          >
            <a href={broker.website} target="_blank" rel="noopener noreferrer">
              Visit Broker Website
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="flex-1 sm:flex-none px-8" 
            asChild
          >
            <a href="/compare">Compare with Other Brokers</a>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrokerDetails;