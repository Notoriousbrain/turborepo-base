import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [ "@company/ui", "@company/*", "@company/*"],
};

export default nextConfig;
