import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "@/components/site/Blocks";
import { ServiceGrid } from "@/components/site/ServiceGrid";
import { QuoteButton } from "@/components/site/EnquiryContext";
import { Btn, Stagger, StaggerItem } from "@/components/site/Motion";
import { business, cctvServices } from "@/lib/catalog";

export const metadata: Metadata = { title: "CCTV Services", description: "CCTV camera installation, analog and IP camera systems, residential and commercial CCTV, plus maintenance and repairs from Vision Solutions." };

const compare = [
  { title: "Analog CCTV systems", tag: "AFFORDABLE & RELIABLE", points: ["Budget-friendly, proven technology", "Simple DVR recording and playback", "Ideal for homes, small shops and offices", "Works with compatible existing cabling"], service: "Analog CCTV Systems" },
  { title: "IP camera systems", tag: "ADVANCED & REMOTE", points: ["High-resolution digital video", "Secure remote viewing from your phone", "Scalable networked NVR systems", "Ideal for growing and larger properties"], service: "IP Camera Systems" },
];

export default function CctvServicesPage() {
  return <>
    <PageHero crumb="CCTV Services" eyebrow="CCTV SERVICES" title={<>Professional CCTV, <span className="vs-grad">done properly.</span></>} lead="Installation, analog and IP camera systems, residential and commercial protection, and dependable maintenance and repairs." image="/images/shop-outdoor.webp">
      <QuoteButton size="lg" preset={{ service: "CCTV Camera Installation" }}>Request a Quote</QuoteButton><Btn variant="ghost" size="lg" href={`tel:${business.phone}`}>Call {business.displayPhone}</Btn>
    </PageHero>

    <section className="vs-section" aria-labelledby="cctv-all-title"><div className="vs-container">
      <SectionHead id="cctv-all-title" eyebrow="OUR CCTV SERVICES" title="Everything you need for a secure property." lead="Choose a service below, or request a quote and we’ll recommend the right solution."/>
      <ServiceGrid items={cctvServices} detailed/>
    </div></section>

    <section className="vs-section vs-section-alt" aria-labelledby="compare-title"><div className="vs-container">
      <SectionHead id="compare-title" eyebrow="ANALOG OR IP?" title="Choosing the right system." lead="Not sure which technology suits you? We’ll explain the options in plain language and recommend what makes sense." align="center"/>
      <Stagger className="vs-compare">{compare.map(c => <StaggerItem key={c.title} className="vs-compare-item"><article className="vs-compare-card"><span className="vs-card-tag">{c.tag}</span><h3>{c.title}</h3><ul className="vs-card-list">{c.points.map(p => <li key={p}><Check size={16}/>{p}</li>)}</ul><QuoteButton variant="ghost" preset={{ service: c.service }}>Ask about {c.title.split(" ")[0].toLowerCase()} cameras</QuoteButton></article></StaggerItem>)}</Stagger>
    </div></section>

    <ProcessSteps/>
    <CtaBand/>
  </>;
}
