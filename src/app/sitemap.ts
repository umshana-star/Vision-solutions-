import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { nav } from "@/lib/catalog";

// Generated per request so the URLs always match the domain the site is served from.
export const dynamic = "force-dynamic";

const priority: Record<string, number> = { "/": 1, "/shop": 0.9, "/cctv-services": 0.9, "/networking": 0.9, "/contact": 0.8, "/about": 0.7 };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const host = h.get("x-forwarded-host")?.split(",")[0]?.trim() || h.get("host") || "localhost:3000";
  const forwardedProto = h.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto = forwardedProto || (host.startsWith("localhost") || /^[\d.]+(:\d+)?$/.test(host) ? "http" : "https");
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || `${proto}://${host}`;
  return nav.map(item => ({ url: base + item.href, changeFrequency: "weekly" as const, priority: priority[item.href] ?? 0.5 }));
}
