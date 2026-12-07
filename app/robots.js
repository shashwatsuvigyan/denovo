import { business } from "@/config/business";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: business.siteUrl ? new URL("/sitemap.xml", business.siteUrl).toString() : undefined,
  };
}
