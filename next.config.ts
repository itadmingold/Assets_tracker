import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the dev server be opened from its network address, not just localhost.
  allowedDevOrigins: ["192.168.1.65"],
};

export default nextConfig;
