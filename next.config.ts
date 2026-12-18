import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 para la fotografía de la portada; 75 para el resto.
    qualities: [75, 90],
  },
};

export default nextConfig;
