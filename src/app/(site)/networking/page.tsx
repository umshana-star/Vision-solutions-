import type { Metadata } from "next";
import { CtaBand, PageHero, ProcessSteps, SectionHead } from "@/components/site/Blocks";
import { ServiceGrid } from "@/components/site/ServiceGrid";
import { QuoteButton } from "@/components/site/EnquiryContext";
import { Btn } from "@/components/site/Motion";
import { business, networkingServices } from "@/lib/catalog";

export const metadata: Metadata = { title: "Internet & Networking", description: "Home and business internet installation, Wi-Fi setup, router configuration, network cabling, office infrastructure and network troubleshooting from Vision Solutions." };

export default function NetworkingPage() {
  const home = networkingServices.filter(s => s.audience === "Home"), biz = networkingServices.filter(s => s.audience === "Business");
  return <>
    <PageHero crumb="Internet & Networking" eyebrow="INTERNET & NETWORKING" title={<>Fast, reliable and <span className="vs-grad">always connected.</span></>} lead="Internet installation, Wi-Fi, structured cabling and network infrastructure for homes and businesses." image="/images/net-office-infra.webp">
      <QuoteButton size="lg" preset={{ service: "Home Wi-Fi Setup" }}>Request a Quote</QuoteButton><Btn variant="ghost" size="lg" href={`tel:${business.phone}`}>Call {business.displayPhone}</Btn>
    </PageHero>

    <section className="vs-section" aria-labelledby="home-net-title"><div className="vs-container">
      <SectionHead id="home-net-title" eyebrow="FOR YOUR HOME" title="Home internet and networking." lead="Strong Wi-Fi, tidy cabling and a network you don’t have to think about."/>
      <ServiceGrid items={home}/>
    </div></section>

    <section className="vs-section vs-section-alt" aria-labelledby="biz-net-title"><div className="vs-container">
      <SectionHead id="biz-net-title" eyebrow="FOR YOUR BUSINESS" title="Business internet and networking." lead="Dependable connectivity and well-built infrastructure for offices, shops and commercial sites."/>
      <ServiceGrid items={biz}/>
    </div></section>

    <ProcessSteps title="From first call to fully connected." lead="A clear, professional process for every internet and networking project."/>
    <CtaBand title="Get your home or business connected." lead="Tell us about your property and what you need, and we’ll recommend the right internet and networking solution."/>
  </>;
}
