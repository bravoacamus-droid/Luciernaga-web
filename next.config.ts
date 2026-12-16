import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 para retratos del equipo, que necesitan más nitidez
    qualities: [75, 90],
  },
};

export default nextConfig;
