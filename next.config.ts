import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Per-company tracking links: /for/ing opens the portfolio and is counted as a visit
  // from that company (see components/VisitAnalytics.tsx).
  async redirects() {
    return [{ source: "/for/:company", destination: "/?ref=:company", permanent: false }];
  },
};

export default nextConfig;
