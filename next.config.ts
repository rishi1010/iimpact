import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560, 3840],
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.vercel.sh",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      { protocol: "https", hostname: "djyocfosfzaesypdfmwl.supabase.co" },
    ],
  },
  // Compiles .wgsl shader imports (vgpu) at build time.
  turbopack: {
    rules: {
      "*.wgsl": wgslTurbopackRule({ minify: true }),
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
