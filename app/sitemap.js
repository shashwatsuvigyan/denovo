import { business } from "@/config/business";

const routes = [
  { path: "/", priority: 1 },
  { path: "/dental-care", priority: 0.9 },
  { path: "/skincare", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap() {
  // Absolute URLs need the production domain (NEXT_PUBLIC_SITE_URL).
  const base = business.siteUrl || "http://localhost:3000";
  return routes.map((route) => ({
    url: new URL(route.path, base).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
