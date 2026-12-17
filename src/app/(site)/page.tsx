import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CircleCheck } from "lucide-react";
import { ServiceIcon } from "@/components/Brand";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import CustomerCategories from "@/components/site/CustomerCategories";
import ContactSection from "@/components/site/ContactSection";
import { ServiceGrid } from "@/components/site/ServiceGrid";
import { ProductGrid } from "@/components/site/ProductGrid";
import { CtaBand, SectionHead, Stats } from "@/components/site/Blocks";
import { Btn, Reveal, Stagger, StaggerItem } from "@/components/site/Motion";
import { business, cctvServices, networkingServices, productCategories, services } from "@/lib/catalog";
import { getPublishedProducts } from "@/lib/products";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Vision Solutions | CCTV, Security Cameras, Internet & Networking" },
  description: "Professional CCTV, security camera sales, internet installation and networking solutions for homes and businesses. Request a free quote from Vision Solutions.",
};

const networkGroups = [
  { label: "HOME", title: "Home Internet & Wi-Fi", text: "Get connected and stay connected, with fast, secure Wi-Fi in every room.", image: "/images/net-home-wifi.webp", alt: "Home Wi-Fi router beside a television", audience: "Home" },
  { label: "BUSINESS", title: "Business Networking", text: "Reliable, structured networks and infrastructure that keep your business running.", image: "/images/net-office-infra.webp", alt: "Business network rack with blue lighting", audience: "Business" },
] as const;

export default async function HomePage() {
  const products = await getPublishedProducts();
  const featured = products.filter(p => p.featured).slice(0, 4);
  const shown = featured.length >= 4 ? featured : [...featured, ...products.filter(p => !p.featured)].slice(0, 4);
  return <>
    <Hero/>
    <Marquee/>
    <CustomerCategories/>

    <section id="cctv-services" className="vs-section vs-section-alt" aria-labelledby="cctv-title"><div className="vs-container">
      <SectionHead id="cctv-title" eyebrow="CCTV SERVICES" title="Surveillance, designed and installed properly." lead="From a single camera to a complete multi-camera system, we plan, install and maintain CCTV that gives you a clear view of what matters."/>
      <ServiceGrid items={cctvServices}/>
      <Reveal className="vs-section-cta"><Btn variant="ghost" size="lg" href="/cctv-services">Explore all CCTV services<ArrowRight size={18}/></Btn></Reveal>
    </div></section>

    <section id="shop" className="vs-section" aria-labelledby="shop-home-title"><div className="vs-container">
      <SectionHead id="shop-home-title" eyebrow="PRODUCTS & CAMERA SHOP" title="Cameras, recorders and equipment." lead="Quality security cameras, recorders, accessories and networking equipment, available to buy with or without installation."/>
      <Reveal className="vs-pills" delay={0.05}>{productCategories.map(c => <Link key={c.slug} href={`/shop?category=${c.slug}`}>{c.name}</Link>)}</Reveal>
      <ProductGrid products={shown}/>
      <Reveal className="vs-section-cta"><Btn size="lg" href="/shop">Visit the camera shop<ArrowRight size={18}/></Btn></Reveal>
    </div></section>

    <section id="networking" className="vs-section vs-section-alt" aria-labelledby="net-title"><div className="vs-container">
      <SectionHead id="net-title" eyebrow="INTERNET & NETWORKING" title="Stay connected, at home and at work." lead="Internet installation, Wi-Fi, structured cabling and network infrastructure, all from the team that already secures your property."/>
      <Stagger className="vs-net-grid">{networkGroups.map(g => <StaggerItem key={g.title} className="vs-net-item"><article className="vs-net-card">
        <div className="vs-net-media"><Image src={g.image} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 50vw"/><div className="vs-net-shade" aria-hidden="true"/><span className="vs-card-tag">{g.label}</span></div>
        <div className="vs-net-body"><h3>{g.title}</h3><p>{g.text}</p>
          <ul className="vs-net-list">{networkingServices.filter(s => s.audience === g.audience).map(s => <li key={s.id}><ServiceIcon id={s.id} size={17}/>{s.name}</li>)}</ul>
          <Btn variant="ghost" href="/networking">Explore {g.label.toLowerCase()} networking<ArrowRight size={16}/></Btn>
        </div>
      </article></StaggerItem>)}</Stagger>
    </div></section>

    <section id="about" className="vs-section" aria-labelledby="about-title"><div className="vs-container vs-about-grid">
      <Reveal className="vs-about-media"><Image src="/images/installation.webp" alt="A Vision Solutions technician installing a security camera" fill sizes="(max-width: 900px) 100vw, 45vw"/><div className="vs-about-badge"><BadgeCheck size={22}/><div><strong>Professional installation</strong><span>Security · CCTV · Networking</span></div></div></Reveal>
      <div>
        <SectionHead id="about-title" eyebrow="ABOUT VISION SOLUTIONS" title="Your partner for security and connectivity." lead="Vision Solutions provides professional security, CCTV, camera sales, internet and networking solutions for homes and businesses. We supply, install and support complete systems, so you deal with one trusted team."/>
        <Reveal delay={0.1}>
          <ul className="vs-points"><li><CircleCheck size={18}/>Complete solutions: cameras, recording, internet and networks</li><li><CircleCheck size={18}/>Honest, jargon-free advice that fits your budget</li><li><CircleCheck size={18}/>Support and maintenance long after installation</li></ul>
          <div className="vs-owner"><span className="vs-owner-avatar">AH</span><span><strong>{business.owner}</strong><small>{business.ownerRole}</small></span><BadgeCheck size={20}/></div>
        </Reveal>
        <Stats items={[{ value: services.length, label: "Security & networking services" }, { value: productCategories.length, label: "Product categories" }, { value: 3, label: "Customer categories" }]}/>
        <Reveal delay={0.1}><Btn variant="ghost" href="/about">More about us<ArrowRight size={16}/></Btn></Reveal>
      </div>
    </div></section>

    <CtaBand/>
    <ContactSection/>
  </>;
}
