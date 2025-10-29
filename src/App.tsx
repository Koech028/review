import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CookieBanner from "@/components/CookieBanner";
import useScrollToTop from "./hooks/useScrollToTop"; 
import Index from "./pages/Index";
import ArticlePage from "@/pages/ArticlePage";
import Brokers from "./pages/Brokers";
import BrokerDetail from "./pages/BrokerDetail";
import Compare from "./pages/Compare";
import Calculator from "./pages/Calculator";
import Blog from "./pages/Blog";
import Admin from "./pages/Admin";
import Contact from "./pages/Contact";
import About from "./pages/About";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* ✅ This component just runs the hook */}
        <ScrollToTopWrapper />
        {/* ✅ Cookie banner appears on all pages */}
        <CookieBanner />

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/brokers" element={<Brokers />} />
          <Route path="/broker/:brokerId" element={<BrokerDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/termsandconditions" element={<TermsAndConditions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

// ✅ This small component triggers the scroll hook whenever the route changes
const ScrollToTopWrapper = () => {
  useScrollToTop();
  return null;
};

export default App;

