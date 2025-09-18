import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        'stunning-orbit-975gqx5g9xj9hr6j-3000.app.github.dev',
        'localhost:3000',
      ],
    }
  },
};

export default nextConfig;
