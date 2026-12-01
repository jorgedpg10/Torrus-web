import type { NextConfig } from "next";

// Sitio 100% estático: `next build` genera la carpeta `out/` que sirve Amplify.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
