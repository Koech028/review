export interface Broker {
  id: string;
  name: string;
  logo: string;
  rating: number;
  regulators: string[];
  minDeposit: string;
  platforms: string[];
  syntheticIndices: boolean;
  spreadFrom: string;
  leverage: string;
  featured: boolean;
  website: string;
  pros: string[];
  cons: string[];
  overview: string;
  accountTypes: string[];
  depositMethods: string[];
  withdrawalMethods: string[];
  customerSupport: string;
  assets: string[];
}

export const brokers: Broker[] = [
  {
    id: "deriv",
    name: "Deriv",
    logo: "🟥",
    rating: 4.8,
    regulators: ["MFSA", "LFSA", "VFSC"],
    minDeposit: "$5",
    platforms: ["MT5", "Deriv X", "Deriv GO", "SmartTrader", "DBot"],
    syntheticIndices: true,
    spreadFrom: "0.0 pips",
    leverage: "Up to 1:1000",
    featured: true,
    website: "https://deriv.com",
    overview: "Deriv is a pioneering online broker specializing in synthetic indices and binary options trading. With over 20 years of experience under its previous brand Binary.com, Deriv has established itself as a trusted platform offering 24/7 trading on synthetic markets. The broker is well-regulated and provides innovative trading tools including automated trading bots and various proprietary platforms alongside MT5.",
    pros: [
      "24/7 synthetic indices trading availability",
      "100+ synthetic assets available",
      "Very low minimum deposit ($5)",
      "Multiple platform options including proprietary solutions",
      "Excellent automated trading tools (DBot)",
      "Copy trading available (Deriv Nakala)",
      "Strong regulation across multiple jurisdictions",
      "No commission on most accounts"
    ],
    cons: [
      "Limited traditional forex pairs compared to competitors",
      "Customer support can be slow during peak times",
      "Education resources could be more comprehensive"
    ],
    accountTypes: ["Standard", "Financial", "Synthetic", "Financial STP"],
    depositMethods: ["Credit/Debit Cards", "Bank Transfer", "E-wallets", "Crypto"],
    withdrawalMethods: ["Bank Transfer", "E-wallets", "Crypto"],
    customerSupport: "24/7 Live Chat, Email Support, Phone (limited hours)",
    assets: ["Synthetic Indices", "Forex", "Cryptocurrencies", "Stock Indices", "Commodities"]
  },
  {
    id: "vantage",
    name: "Vantage",
    logo: "🟦",
    rating: 4.5,
    regulators: ["ASIC", "FCA", "CIMA"],
    minDeposit: "$50",
    platforms: ["MT4", "MT5", "TradingView", "Vantage App"],
    syntheticIndices: true,
    spreadFrom: "0.0 pips",
    leverage: "Up to 1:500",
    featured: false,
    website: "https://www.vantagemarkets.com",
    overview: "Vantage is a multi-asset broker that has expanded into synthetic indices trading. Known for its tight spreads and strong regulatory framework, Vantage offers a professional trading environment with access to both traditional and synthetic markets. The broker provides excellent trading conditions and has recently added synthetic indices to its product lineup.",
    pros: [
      "Strong regulation (ASIC, FCA)",
      "Tight spreads from 0.0 pips",
      "ECN pricing available",
      "Good range of account types",
      "Professional trading environment",
      "TradingView integration"
    ],
    cons: [
      "Limited synthetic indices compared to Deriv",
      "Higher minimum deposit requirement",
      "Newer to synthetic indices market",
      "Limited proprietary trading tools"
    ],
    accountTypes: ["Standard STP", "RAW ECN", "Pro ECN"],
    depositMethods: ["Credit/Debit Cards", "Bank Transfer", "E-wallets"],
    withdrawalMethods: ["Bank Transfer", "E-wallets", "Credit/Debit Cards"],
    customerSupport: "24/5 Live Chat, Email Support, Phone",
    assets: ["Forex", "Synthetic Indices", "Indices", "Commodities", "Cryptocurrencies", "Shares"]
  },
  {
    id: "weltrade",
    name: "Weltrade",
    logo: "🟩",
    rating: 4.2,
    regulators: ["FSA (St. Vincent)"],
    minDeposit: "$25",
    platforms: ["MT4"],
    syntheticIndices: true,
    spreadFrom: "1.8 pips",
    leverage: "Up to 1:1000",
    featured: false,
    website: "https://www.weltrade.com",
    overview: "Weltrade is a broker that offers synthetic indices trading alongside traditional forex and CFDs. Operating since 2006, Weltrade provides traders with access to continuous synthetic markets with competitive trading conditions. The broker focuses on simplicity and accessibility for traders of all levels.",
    pros: [
      "Low minimum deposit",
      "High leverage available",
      "Synthetic indices available 24/7",
      "Simple account structure",
      "No commission trading"
    ],
    cons: [
      "Limited regulation",
      "Only MT4 platform available",
      "Wider spreads than competitors",
      "Limited educational resources",
      "Smaller synthetic indices selection"
    ],
    accountTypes: ["Micro", "Classic", "ECN"],
    depositMethods: ["Credit/Debit Cards", "Bank Transfer", "E-wallets", "Crypto"],
    withdrawalMethods: ["Bank Transfer", "E-wallets"],
    customerSupport: "24/5 Email Support, Live Chat",
    assets: ["Forex", "Synthetic Indices", "Metals", "Energies"]
  },
  {
    id: "fxprimus",
    name: "FX Primus",
    logo: "🟨",
    rating: 4.3,
    regulators: ["VFSC", "FSA"],
    minDeposit: "$100",
    platforms: ["MT4", "MT5", "cTrader"],
    syntheticIndices: true,
    spreadFrom: "0.0 pips",
    leverage: "Up to 1:1000",
    featured: false,
    website: "https://fxprimus.com",
    overview: "FX Primus is an established broker that has incorporated synthetic indices into its product offering. Known for transparent pricing and multiple platform options, FX Primus caters to traders seeking diverse trading instruments including synthetic markets with professional-grade execution.",
    pros: [
      "Multiple platform options including cTrader",
      "Tight spreads available",
      "Good customer service reputation",
      "Multiple account types",
      "Decent synthetic indices selection"
    ],
    cons: [
      "Higher minimum deposit",
      "Smaller synthetic indices range than Deriv",
      "Limited proprietary tools",
      "Less focus on synthetic markets"
    ],
    accountTypes: ["Micro", "Standard", "Premium", "VIP"],
    depositMethods: ["Credit/Debit Cards", "Bank Transfer", "E-wallets"],
    withdrawalMethods: ["Bank Transfer", "E-wallets"],
    customerSupport: "24/5 Live Chat, Email, Phone",
    assets: ["Forex", "Synthetic Indices", "Indices", "Commodities", "Stocks"]
  },
  {
    id: "rcgmarkets",
    name: "RCG Markets",
    logo: "🟧",
    rating: 4.0,
    regulators: ["FSA (St. Vincent)"],
    minDeposit: "$100",
    platforms: ["MT4", "MT5"],
    syntheticIndices: true,
    spreadFrom: "0.0 pips",
    leverage: "Up to 1:500",
    featured: false,
    website: "https://www.rcgmarkets.com",
    overview: "RCG Markets offers synthetic indices trading as part of its diverse product lineup. The broker provides competitive spreads and reliable execution for traders interested in 24/7 synthetic market access. While newer to the synthetic indices space, RCG Markets offers solid trading conditions.",
    pros: [
      "Competitive spreads",
      "Both MT4 and MT5 available",
      "24/7 synthetic trading",
      "Multiple account types",
      "Reasonable leverage options"
    ],
    cons: [
      "Limited regulation",
      "Smaller synthetic indices selection",
      "Less established in synthetic markets",
      "Limited educational content on synthetics",
      "Higher minimum deposit"
    ],
    accountTypes: ["Standard", "ECN", "VIP"],
    depositMethods: ["Credit/Debit Cards", "Bank Transfer", "E-wallets"],
    withdrawalMethods: ["Bank Transfer", "E-wallets"],
    customerSupport: "24/5 Live Chat, Email Support",
    assets: ["Forex", "Synthetic Indices", "Indices", "Commodities", "Cryptocurrencies"]
  }
];