import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ✅ Logo + description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-transparent">
                <img
                  src="/favicon.jpg"
                  alt="SyntheticsPRO logo"
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="font-bold text-lg text-foreground">SyntheticsPRO</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for synthetic Indices, Broker reviews, Comparisons and Synthetic Education.
            </p>
          </div>

          {/* ✅ Brokers section */}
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

          {/* ✅ Resources section */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/compare" className="hover:text-primary transition-colors">Compare Brokers</Link></li>
              <li><Link to="/calculator" className="hover:text-primary transition-colors">Pip Calculator</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog & Guides</Link></li>
              <li><Link to="/admin" className="hover:text-primary transition-colors">Admin login</Link></li>
            </ul>
          </div>

          {/* ✅ Legal section */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacypolicy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/termsandconditions" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* ✅ Footer bottom line */}
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground space-y-3">
          {/* Risk Warning */}
          <p className="text-red-500 font-medium">
            ⚠️ Risk Warning: Trading involves risk. You may lose all your capital. Trade responsibly.
          </p>

          {/* Copyright + Powered by */}
          <p>© {new Date().getFullYear()} SyntheticsPRO. All rights reserved.</p>
         <p className="text-xs">
            Powered by{" "}
            <a
              href="https://savannadesignsagency.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              Savanna Designs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
