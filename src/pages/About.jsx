import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Target, Globe, CheckCircle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About SyntheticsPRO</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted source for honest reviews, educational insights, and transparent guidance on trading synthetic indices and online broker platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* About Us */}
          <Card>
            <CardHeader>
              <Users className="w-12 h-12 text-primary mb-4" />
              <CardTitle>Who We Are</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Welcome to <strong>SyntheticsPRO</strong> — a hub created to help traders, beginners, and professionals make informed decisions through independent analysis, verified user insights, and comparison guides across the synthetic indices market.
              </p>
              <p className="text-muted-foreground mt-3">
                We are not a broker and do not offer financial services. Our platform provides <strong>educational and informational content only</strong> to promote responsible and well-informed trading.
              </p>
            </CardContent>
          </Card>

          {/* What We Do */}
          <Card>
            <CardHeader>
              <Globe className="w-12 h-12 text-primary mb-4" />
              <CardTitle>What We Do</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Review brokers and synthetic indices platforms using real performance data.</li>
                <li>Educate readers on risk management, market structure, and responsible trading.</li>
                <li>Promote transparency and compliance among synthetic indices brokers.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Mission */}
          <Card>
            <CardHeader>
              <Target className="w-12 h-12 text-primary mb-4" />
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To simplify synthetic indices trading education and bring clarity to global traders through unbiased insights and reliable resources.
              </p>
            </CardContent>
          </Card>

          {/* Vision and Core Values */}
          <Card>
            <CardHeader>
              <CheckCircle className="w-12 h-12 text-primary mb-4" />
              <CardTitle>Our Vision & Core Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Vision: To become the most trusted online hub for synthetic-indices research and broker insights.
              </p>
              <p className="text-muted-foreground">
                <strong>Core Values:</strong> Transparency | Integrity | Education | Community
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20 text-center">
          <CardHeader>
            <CardTitle>Join Our Community</CardTitle>
            <CardDescription>
              Stay informed and trade smarter with reliable insights and transparent reviews.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a
              href="https://t.me/syntheticsPROacademy"
               target="_blank"
              rel="noopener noreferrer"
                className="text-primary font-medium underline hover:no-underline">
                  Join →
            </a>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default About;

