"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { LayoutGrid, PackageSearch, Search, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { business, categoryBySlug, productCategories } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { Btn, Stagger, StaggerItem } from "./Motion";
import { ProductGrid } from "./ProductGrid";

export default function ShopFront({ products, initialCategory }: { products: Product[]; initialCategory?: string }) {
  const [cat, setCat] = useState(initialCategory && categoryBySlug(initialCategory) ? initialCategory : "all"), [q, setQ] = useState("");
  const counts = useMemo(() => { const m: Record<string, number> = {}; for (const p of products) m[p.category] = (m[p.category] || 0) + 1; return m; }, [products]);
  const list = useMemo(() => products.filter(p => (cat === "all" || p.category === cat) && `${p.name} ${p.description}`.toLowerCase().includes(q.trim().toLowerCase())), [products, cat, q]);
  const select = (slug: string) => { setCat(slug); setTimeout(() => document.getElementById("shop-results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60); };
  const title = cat === "all" ? "All products" : categoryBySlug(cat)?.name;
  return <section className="vs-section vs-shop" aria-labelledby="shop-title"><div className="vs-container">
    <h2 id="shop-title" className="vs-h2 vs-shop-title">Shop by category</h2>
    <Stagger className="vs-shop-tiles">
      <StaggerItem><button className={`vs-tile vs-tile-all${cat === "all" ? " is-selected" : ""}`} aria-pressed={cat === "all"} onClick={() => select("all")}><LayoutGrid size={30} strokeWidth={1.5}/><span className="vs-tile-name">All products</span><span className="vs-tile-count">{products.length} items</span></button></StaggerItem>
      {productCategories.map(c => <StaggerItem key={c.slug}><button className={`vs-tile${cat === c.slug ? " is-selected" : ""}`} aria-pressed={cat === c.slug} onClick={() => select(c.slug)}>
        <Image src={c.image} alt="" fill sizes="(max-width: 900px) 50vw, 20vw"/><span className="vs-tile-shade" aria-hidden="true"/>
        <span className="vs-tile-body"><span className="vs-tile-name">{c.name}</span><span className="vs-tile-count">{counts[c.slug] || 0} {(counts[c.slug] || 0) === 1 ? "item" : "items"}</span></span>
      </button></StaggerItem>)}
    </Stagger>

    <div id="shop-results" className="vs-shop-bar">
      <div><h2 className="vs-shop-heading">{title}</h2><p>{list.length} {list.length === 1 ? "product" : "products"}{q && ` matching “${q}”`}</p></div>
      <label className="vs-search"><Search size={17}/><span className="sr-only">Search products</span><input type="search" placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)}/>{q && <button type="button" aria-label="Clear search" onClick={() => setQ("")}><X size={15}/></button>}</label>
    </div>

    {list.length > 0 ? <ProductGrid products={list}/> : <div className="vs-empty"><PackageSearch size={42} strokeWidth={1.4}/><h3>{products.length === 0 ? "Our catalogue is being updated" : "No products match your search"}</h3><p>{products.length === 0 ? "Please contact us and we’ll gladly help you find the right camera or equipment." : "Try another category or search term, or ask us. If we don’t have it listed, we can usually source it."}</p><div className="vs-empty-actions">{products.length > 0 && <Btn variant="ghost" onClick={() => { setQ(""); setCat("all"); }}>Clear filters</Btn>}<Btn variant="whatsapp" href={business.whatsapp} external><WhatsAppIcon size={17}/>Ask on WhatsApp</Btn></div></div>}
  </div></section>;
}
