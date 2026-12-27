import type { NextConfig } from "next";
function indexingAllowed() {
  try { return process.env.SITE_INDEXABLE === "1" && new URL(process.env.SITE_URL ?? "").protocol === "https:"; } catch { return false; }
}
const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{source:"/:path*",headers:[
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      ...(indexingAllowed() ? [] : [{key:"X-Robots-Tag",value:"noindex, nofollow"}])
    ]}];
  },
  images:{formats:["image/avif","image/webp"]}
};
export default config;
