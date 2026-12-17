import type { ReactNode } from "react";
import SiteShell from "@/components/site/SiteShell";
import { business } from "@/lib/catalog";
import { getPublishedProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const products = await getPublishedProducts();
  const structuredData = {
    "@context": "https://schema.org", "@type": "LocalBusiness", name: business.name,
    description: "Professional CCTV, security camera sales, internet installation and networking solutions for homes and businesses.",
    slogan: "See More. Feel Safer. Stay Connected.", telephone: "+27750965006", email: business.email,
    founder: { "@type": "Person", name: business.owner },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}/>
    <SiteShell productNames={products.map(p => p.name)}>{children}</SiteShell>
  </>;
}
