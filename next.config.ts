import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Libera acessos locais que configuramos  antes
  allowedDevOrigins: ['192.168.2.199', 'localhost:3000'],
  
  // Type checking is run explicitly before publishing.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;