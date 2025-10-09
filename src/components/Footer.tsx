import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">SI</span>
              </div>
              <span className="font-bold text-lg">SyntheticBrokers</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for synthetic indices broker reviews and comparisons.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Brokers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/broker/deriv" className="hover:text-primary transition-colors">Deriv</Link></li>
              <li><Link to="/broker/vantage" className="hover:text-primary transition-colors">Vantage</Link></li>
              <li><Link to="/broker/weltrade" className="hover:text-primary transition-colors">Weltrade</Link></li>
              <li><Link to="/broker/fxprimus" className="hover:text-primary transition-colors">FX Primus</Link></li>
              <li><Link to="/broker/rcgmarkets" className="hover:text-primary transition-colors">RCG Markets</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/compare" className="hover:text-primary transition-colors">Compare Brokers</Link></li>
              <li><Link to="/calculator" className="hover:text-primary transition-colors">Pip Calculator</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog & Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Risk Disclosure</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} SyntheticBrokers. All rights reserved.</p>
          <p className="mt-2">Trading involves risk. CFDs are complex instruments and come with a high risk of losing money.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;