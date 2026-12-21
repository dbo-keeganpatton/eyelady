import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  // KML is read at runtime via fs, so the tracer can't see it; include it in the standalone output.
  outputFileTracingIncludes: {
    "/api/gemini": ["./data/**/*"]
  }
};

export default nextConfig;
