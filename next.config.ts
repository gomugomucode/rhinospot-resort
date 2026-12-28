import type { NextConfig } from "next";
import { indexingConfig } from "./src/lib/indexing";
const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{source:"/:path*",headers:[
      {key:"X-Content-Type-Options",value:"nosniff"},
      ...(process.env.VERCEL_GIT_COMMIT_SHA ? [{key:"X-Rhino-Release",value:process.env.VERCEL_GIT_COMMIT_SHA}] : []),
      {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      ...(indexingConfig.indexable ? [] : [{key:"X-Robots-Tag",value:"noindex, nofollow"}])
     ]}, {source:"/media-display/:path*",headers:[{key:"Cache-Control",value:"public, max-age=86400, stale-while-revalidate=604800"}]}];
  },
  images: {
    // Keep source photos intact; deliver only the resolution required by each viewport.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 390, 480, 640, 720, 768, 828, 960, 1080, 1280, 1440, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 192, 256],
    minimumCacheTTL: 86400,
  }
};
export default config;
