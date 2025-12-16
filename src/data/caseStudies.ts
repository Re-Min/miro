export const caseStats = [
  { label: "Successful Campaigns", value: "150+" },
  { label: "Average ROI", value: "340%" },
  { label: "Total Sales Generated", value: "$50M+" },
  { label: "Creators Partnered", value: "25K+" },
];

export const featuredCase = {
  tabs: ["Baseus", "Rpggo", "Taobao", "Felo AI"],
  brand: "Baseus",
  industry: "D2C, Ecommerce",
  summary: "6 month campaign • $500K+ budget",
  metrics: [
    { label: "Overperformance", value: "+900%" },
    { label: "ROI", value: "340%" },
    { label: "Creators Activated", value: "2,000+" },
    { label: "Engagement", value: "8.5%" },
  ],
  challenge:
    "Fragmented influencer ops, capped headcount, and stalled growth due to manual creator discovery.",
  solution: [
    "Unified campaigns inside Microlect",
    "AI-powered matching & outreach",
    "Single dashboard for ROI tracking",
    "Performance-based optimization",
  ],
  quote:
    "Microlect delivered scale and efficiency we never thought possible. They're our global creator OS.",
  quoteOwner: "Sheryl, Head of Growth at Baseus",
  image:
    "https://iad.microlink.io/9K9Sfj4c6KlukJsEljZdWXSPJrJq6PM2sbdLDKwI9ZtXOeXuYGlmeV8DyDv0IeTbk3BCPwZ_UvqoCb0udHF0UQ.png",
};

export type CaseCard = {
  title: string;
  brand: string;
  duration: string;
  roi: string;
  reach: string;
  creators: string;
  quote: string;
  spokesperson: string;
  tags: string[];
  image: string;
};

export const caseLibrary: CaseCard[] = [
  {
    title: "OpenArt",
    brand: "Software, App",
    duration: "3 months campaign",
    roi: "320% ROI / Perf.",
    reach: "5+ Sales / Reach",
    creators: "800+ Creators",
    quote:
      "Microlect's AI matching surfaced creators who truly understood our creative AI platform.",
    spokesperson: "Sarah Chen — Head of Growth",
    tags: ["AI", "App", "Software"],
    image:
      "https://iad.microlink.io/Xyg3fuN1ErXl2Q4kHJVzxHDEMn8qp9rtV9gxwL-MynZOicA_hUuoEFCZlusM93aquXV9Jk3Y6JxueCmx7mdkAg.png",
  },
  {
    title: "Context",
    brand: "Software, App",
    duration: "2 months campaign",
    roi: "280% ROI / Perf.",
    reach: "3+ Sales / Reach",
    creators: "500+ Creators",
    quote: "Microlect helped us reach new SaaS users at scale.",
    spokesperson: "Context Growth Team",
    tags: ["SaaS", "App", "Software"],
    image:
      "https://iad.microlink.io/xwkqo83ITh0gkLCfkCuN1Q8jCUd9buyjFbS6p0zDmdmhUo34trCjwywRSYtG--lJdTN7VC5s4lejH_DUoNqUVg.png",
  },
  {
    title: "Fellou",
    brand: "Software, App",
    duration: "3 months campaign",
    roi: "410% ROI / Perf.",
    reach: "7+ Sales / Reach",
    creators: "900+ Creators",
    quote: "Microlect enabled our global SaaS expansion.",
    spokesperson: "Fellou Growth Team",
    tags: ["AI", "App", "Software"],
    image:
      "https://iad.microlink.io/RPqa0V9OlI75Bw6IXPO9E07KEHQaRNgWzAfGBqPKeEMmvZymchwVOC82e_YQcsxZ3cTYskfbcRUn146uKd-rPA.png",
  },
  {
    title: "Kusan Bazaar",
    brand: "Restaurants",
    duration: "2 months campaign",
    roi: "200% ROI / Perf.",
    reach: "1 Sales / Reach",
    creators: "300+ Creators",
    quote: "Filled our tables with local creator buzz.",
    spokesperson: "Kusan Bazaar Team",
    tags: ["Restaurant", "Local", "Food"],
    image:
      "https://iad.microlink.io/TQAZJ7BfwMDtQaXpafySTh8jplXUvZjSHtj2aELaDtgrR8K7FpUR-PLgD9OP3_CdlSNd0L9KhYYde4EtviDKeA.png",
  },
  {
    title: "Regift",
    brand: "Software, App",
    duration: "1 month campaign",
    roi: "250% ROI / Perf.",
    reach: "2+ Sales / Reach",
    creators: "400+ Creators",
    quote: "Launched our gifting app with micro-creators.",
    spokesperson: "Regift Product Team",
    tags: ["App", "Gifting", "Software"],
    image:
      "https://iad.microlink.io/71DmoFalPtjPaDAl7Ayqk4KutyPobkAtaNF8jj9LeG3yetqEN73gAU6DeP4FXbRxQsIgDXTl0n_986quOed2qg.png",
  },
  {
    title: "Pippit",
    brand: "Software, App",
    duration: "2 months campaign",
    roi: "300% ROI / Perf.",
    reach: "4+ Sales / Reach",
    creators: "600+ Creators",
    quote: "Boosted our app installs and retention.",
    spokesperson: "Pippit Growth Team",
    tags: ["App", "Video", "Software"],
    image:
      "https://iad.microlink.io/z9VZwPBFxT_gZypRlTpj511F6rz-seQMvem7UxfoTazdr8pzRaYCHDjPOl6xbBfycYNmu1vTrmqDl_4z3YJc_w.png",
  },
];

export const industryInsights = [
  {
    name: "Beauty & Cosmetics",
    roi: "385% Avg ROI",
    engagement: "8.2% Engagement",
    platform: "Top Platform: TikTok",
    insight: "UGC + TikTok drives 2x ROI",
  },
  {
    name: "Tech & SaaS",
    roi: "320% Avg ROI",
    engagement: "6.8% Engagement",
    platform: "Top Platform: YouTube",
    insight: "Educational content wins",
  },
  {
    name: "Fashion",
    roi: "295% Avg ROI",
    engagement: "7.5% Engagement",
    platform: "Top Platform: Instagram",
    insight: "Influencer collabs boost reach",
  },
  {
    name: "Food & Beverage",
    roi: "275% Avg ROI",
    engagement: "7.1% Engagement",
    platform: "Top Platform: TikTok",
    insight: "Recipe videos go viral",
  },
  {
    name: "E-commerce",
    roi: "310% Avg ROI",
    engagement: "6.9% Engagement",
    platform: "Top Platform: Instagram",
    insight: "Unboxing + reviews = sales",
  },
  {
    name: "Health & Fitness",
    roi: "290% Avg ROI",
    engagement: "8.0% Engagement",
    platform: "Top Platform: YouTube",
    insight: "Challenges drive engagement",
  },
];
