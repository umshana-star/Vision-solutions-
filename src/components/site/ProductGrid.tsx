"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { Dialog } from "@/components/Dialog";
import { categoryBySlug, formatPrice, waLink } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { Btn } from "./Motion";
import { useEnquiry } from "./EnquiryContext";

const productImage = (p: Product) => p.imageUrl || categoryBySlug(p.category)?.image || "/images/shop-ip.webp";
const priceLabel = (p: Product) => p.priceCents != null ? formatPrice(p.priceCents) : "Price on request";
const enquiryLink = (p: Product) => waLink(`Hello Vision Solutions, I'd like to enquire about: ${p.name} (${categoryBySlug(p.category)?.name ?? "Product"}).${p.priceCents != null ? ` Listed at ${formatPrice(p.priceCents)}.` : ""} Is it available?`);

export function ProductGrid({ products }: { products: Product[] }) {
  const [detail, setDetail] = useState<Product | null>(null), { open } = useEnquiry();
  return <>
    <div className="vs-product-grid">
      <AnimatePresence mode="popLayout">
        {products.map((p, i) => <motion.article key={p.id} layout className="vs-product" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: Math.min(i % 4, 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}>
          <button className="vs-product-media" onClick={() => setDetail(p)} aria-label={`View details for ${p.name}`}>
            <Image src={productImage(p)} alt={p.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" unoptimized={productImage(p).startsWith("http")}/>
            {p.featured && <span className="vs-product-badge">Featured</span>}
            <span className="vs-product-view"><Eye size={16}/>Quick view</span>
          </button>
          <div className="vs-product-body">
            <span className="vs-chip">{categoryBySlug(p.category)?.name}</span>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="vs-product-foot">
              <strong className={`vs-price${p.priceCents == null ? " is-ask" : ""}`}>{priceLabel(p)}</strong>
              <div className="vs-product-actions">
                <Btn variant="whatsapp" href={enquiryLink(p)} external ariaLabel={`Enquire about ${p.name} on WhatsApp`}><WhatsAppIcon size={17}/>Enquire</Btn>
                <button className="vs-icon-btn" onClick={() => setDetail(p)} aria-label={`Details for ${p.name}`}><ArrowUpRight size={18}/></button>
              </div>
            </div>
          </div>
        </motion.article>)}
      </AnimatePresence>
    </div>
    {detail && <Dialog dark title={detail.name} onClose={() => setDetail(null)}>
      <div className="vs-pd-media"><Image src={productImage(detail)} alt={detail.name} fill sizes="560px" unoptimized={productImage(detail).startsWith("http")}/></div>
      <div className="dialog-content">
        <span className="vs-chip">{categoryBySlug(detail.category)?.name}</span>
        <h2>{detail.name}</h2>
        <p className="dialog-description">{detail.description}</p>
        <div className="vs-pd-price"><span>Price</span><strong>{priceLabel(detail)}</strong></div>
        <div className="vs-pd-actions">
          <Btn variant="whatsapp" href={enquiryLink(detail)} external><WhatsAppIcon size={18}/>WhatsApp enquiry</Btn>
          <Btn onClick={() => { const p = detail; setDetail(null); open({ service: "Camera or product purchase", productEnquiry: p.name }); }}>Request a quote<ArrowUpRight size={16}/></Btn>
        </div>
      </div>
    </Dialog>}
  </>;
}
