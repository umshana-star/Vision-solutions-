import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import ShopFront from "@/components/site/ShopFront";
import { Btn } from "@/components/site/Motion";
import { business } from "@/lib/catalog";
import { getPublishedProducts } from "@/lib/products";
import { WhatsAppIcon } from "@/components/Brand";

export const metadata: Metadata = { title: "Camera Shop", description: "Shop analog and IP security cameras, wireless, indoor and outdoor cameras, DVR and NVR recorders, accessories, cables, power supplies and networking equipment." };

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [products, params] = await Promise.all([getPublishedProducts(), searchParams]);
  const category = typeof params.category === "string" ? params.category : undefined;
  return <>
    <PageHero crumb="Camera Shop" eyebrow="PRODUCTS & CAMERA SHOP" title={<>Security cameras and <span className="vs-grad">equipment.</span></>} lead="Analog and IP cameras, recorders, accessories, cabling, power supplies and networking equipment. Enquire on WhatsApp for current stock and pricing." image="/images/shop-dvr.webp">
      <Btn variant="whatsapp" size="lg" href={business.whatsapp} external><WhatsAppIcon size={19}/>WhatsApp enquiry</Btn>
    </PageHero>
    <ShopFront products={products} initialCategory={category}/>
    <CtaBand title="Need help choosing the right equipment?" lead="Tell us about your property and we’ll recommend the right cameras, recorder and accessories, with professional installation if you’d like it."/>
  </>;
}
