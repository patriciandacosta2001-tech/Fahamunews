import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/*": ["./content/articles/**/*.mdoc"],
  },
};
export default nextConfig;
