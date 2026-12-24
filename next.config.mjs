/** @type {import('next').NextConfig} */
const nextConfig = {
  // Off so the imperative WebGL galaxy mounts once (Strict Mode double-invokes
  // effects in dev, which re-initializes the canvas and breaks one-shot reads).
  reactStrictMode: false,
  // Skills moved into the Experience page's toolkit when Research took its tab.
  async redirects() {
    return [
      { source: "/skills", destination: "/experience#toolkit", permanent: false },
      // The watsonx hackathon project was renamed to its real name, StormBridge NL.
      { source: "/projects/ibm-watsonx-hackathon", destination: "/projects/stormbridge-nl", permanent: true },
      // Removed: the backtest engine is the team's work, not a personal project.
      { source: "/projects/quant-backtesting-engine", destination: "/projects/backtest-visualizer-screener-build", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
