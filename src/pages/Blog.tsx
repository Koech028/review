import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FileText, BookOpen, TrendingUp, Shield, Clock, HelpCircle } from "lucide-react";

const Blog = () => {
  const articles = [
    {
      title: "What Are Synthetic Indices?",
      description: "A comprehensive guide to understanding synthetic indices and how they differ from traditional markets.",
      category: "Beginner's Guide",
      icon: BookOpen,
      readTime: "5 min read"
    },
    {
      title: "Top 5 Strategies for Trading Synthetic Indices",
      description: "Proven trading strategies specifically designed for 24/7 synthetic markets.",
      category: "Trading Strategies",
      icon: TrendingUp,
      readTime: "8 min read"
    },
    {
      title: "Risk Management in Synthetic Trading",
      description: "Essential risk management techniques to protect your capital when trading synthetics.",
      category: "Risk Management",
      icon: Shield,
      readTime: "6 min read"
    },
    {
      title: "Advantages of 24/7 Trading",
      description: "Why round-the-clock trading with synthetic indices can benefit your trading lifestyle.",
      category: "Market Insights",
      icon: Clock,
      readTime: "4 min read"
    },
    {
      title: "Choosing the Right Synthetic Indices Broker",
      description: "Key factors to consider when selecting a broker for synthetic indices trading.",
      category: "Broker Selection",
      icon: FileText,
      readTime: "7 min read"
    },
    {
      title: "Understanding Volatility Indices",
      description: "Deep dive into volatility indices and how to trade them effectively.",
      category: "Market Analysis",
      icon: TrendingUp,
      readTime: "9 min read"
    }
  ];

  const faqs = [
    {
      question: "What are synthetic indices?",
      answer: "Synthetic indices are simulated markets that mimic real-world market movements but are available for trading 24/7, unaffected by real-world events."
    },
    {
      question: "Can I trade synthetic indices on weekends?",
      answer: "Yes! One of the major advantages of synthetic indices is that they're available for trading 24 hours a day, 7 days a week, including weekends."
    },
    {
      question: "What's the minimum deposit to start trading?",
      answer: "With Deriv, you can start trading synthetic indices with as little as $5, making it accessible for traders of all levels."
    },
    {
      question: "Are synthetic indices suitable for beginners?",
      answer: "Yes, synthetic indices can be suitable for beginners due to their predictable volatility patterns and 24/7 availability, allowing practice at any time."
    },
    {
      question: "What platforms support synthetic indices trading?",
      answer: "Major platforms like MT5, Deriv's proprietary platforms, and others support synthetic indices trading. Deriv offers the widest range of synthetic instruments."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Trading Guides & Resources</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn everything about synthetic indices trading - from beginner guides to advanced strategies.
          </p>
        </div>

        {/* Featured Article */}
        <Card className="mb-12 overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="grid md:grid-cols-2 gap-6 p-8">
            <div className="flex flex-col justify-center">
              <Badge className="w-fit mb-4">Featured Guide</Badge>
              <h2 className="text-3xl font-bold mb-4">Complete Guide to Synthetic Indices Trading</h2>
              <p className="text-muted-foreground mb-6">
                Everything you need to know to start trading synthetic indices successfully. From basic concepts to advanced techniques.
              </p>
              <div className="flex gap-3">
                <Button size="lg">Read Guide</Button>
                <Button size="lg" variant="outline">Watch Video</Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <BookOpen className="w-48 h-48 text-primary/20" />
            </div>
          </div>
        </Card>

        {/* Articles Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <article.icon className="w-10 h-10 text-primary" />
                    <Badge variant="secondary">{article.readTime}</Badge>
                  </div>
                  <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{article.category}</Badge>
                    <Button variant="ghost" size="sm">
                      Read More →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQs Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <HelpCircle className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Common questions about synthetic indices trading answered
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-2">Ready to Start Trading Synthetic Indices?</CardTitle>
            <CardDescription className="text-lg">
              Open an account with Deriv and start trading over 100 synthetic assets 24/7
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="deriv" asChild>
              <a href="https://deriv.com" target="_blank" rel="noopener noreferrer">
                Open Deriv Account
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/compare">Compare Brokers</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Blog;