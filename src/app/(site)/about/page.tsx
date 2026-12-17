import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Cctv, CircleCheck, Globe, Handshake, Network, ShieldCheck, Store, Wrench } from "lucide-react";
import { CtaBand, PageHero, SectionHead, Stats } from "@/components/site/Blocks";
import { Reveal, Stagger, StaggerItem, Btn } from "@/components/site/Motion";
import { QuoteButton } from "@/components/site/EnquiryContext";
import { business, productCategories, services } from "@/lib/catalog";

export const metadata: Metadata = { title: "About Us", description: "Vision Solutions is a provider of professional security, CCTV, camera sales, internet and networking solutions. Meet owner Andile Phadazee Hlatshwayo." };

const pillars = [
  { Icon: Cctv, title: "Security & CCTV", text: "Analog and IP camera systems for homes, individuals and businesses, professionally installed and maintained.", href: "/cctv-services" },
  { Icon: Store, title: "Camera sales", text: "Cameras, recorders, accessories, cabling and equipment, with or without installation.", href: "/shop" },
  { Icon: Globe, title: "Internet installation", text: "Home and business internet set up properly, with the right router in the right place.", href: "/networking" },
  { Icon: Network, title: "Networking solutions", text: "Wi-Fi, structured cabling and office network infrastructure that scales with you.", href: "/networking" },
];
const reasons = [
  { Icon: Wrench, title: "Professional workmanship", text: "Neat, careful installation and a final walkthrough, every time." },
  { Icon: Handshake, title: "Honest advice", text: "Straightforward recommendations, matched to your property and budget." },
  { Icon: ShieldCheck, title: "One trusted team", text: "Security, cameras, internet and networking under one roof." },
  { Icon: BadgeCheck, title: "Support that stays", text: "Maintenance, repairs and guidance after the installation is done." },
];

export default function AboutPage() {
  return <>
    <PageHero crumb="About" eyebrow="ABOUT VISION SOLUTIONS" title={<>Security and connectivity <span className="vs-grad">you can trust.</span></>} lead="Vision Solutions is a provider of professional security, CCTV, camera sales, internet and networking solutions for homes, individuals and businesses." image="/images/security-hero.webp">
      <QuoteButton size="lg" preset={{}}>Request a Quote</QuoteButton><Btn variant="ghost" size="lg" href="/contact">Contact us</Btn>
    </PageHero>

    <section className="vs-section" aria-labelledby="story-title"><div className="vs-container vs-about-grid">
      <Reveal className="vs-about-media"><Image src="/images/installation.webp" alt="A technician installing a security camera" fill sizes="(max-width: 900px) 100vw, 45vw"/></Reveal>
      <div>
        <SectionHead id="story-title" eyebrow="WHO WE ARE" title="See more. Feel safer. Stay connected." lead="We believe feeling safe, and staying connected, should be simple. That’s why we bring CCTV, security cameras, internet and networking together, with a personal, hands-on approach to every job."/>
        <Reveal delay={0.1}>
          <ul className="vs-points"><li><CircleCheck size={18}/>Solutions designed around your property, not a one-size-fits-all package</li><li><CircleCheck size={18}/>Quality equipment, supplied and installed by the same team</li><li><CircleCheck size={18}/>Clear communication from the first call to the final handover</li></ul>
          <div className="vs-owner vs-owner-large"><span className="vs-owner-avatar">AH</span><span><strong>{business.owner}</strong><small>{business.ownerRole}</small></span><BadgeCheck size={22}/></div>
        </Reveal>
      </div>
    </div></section>

    <section className="vs-section vs-section-alt" aria-labelledby="pillars-title"><div className="vs-container">
      <SectionHead id="pillars-title" eyebrow="WHAT WE DO" title="Four ways we keep you protected and connected." align="center"/>
      <Stagger className="vs-pillars">{pillars.map(({ Icon, title, text, href }) => <StaggerItem key={title} className="vs-pillar-item"><Link href={href} className="vs-pillar"><span className="vs-pillar-icon"><Icon size={26} strokeWidth={1.6}/></span><h3>{title}</h3><p>{text}</p><span className="vs-card-link">Learn more<ArrowRight size={16}/></span></Link></StaggerItem>)}</Stagger>
    </div></section>

    <section className="vs-section" aria-labelledby="why-title"><div className="vs-container">
      <SectionHead id="why-title" eyebrow="WHY VISION SOLUTIONS" title="The difference is in the details." align="center"/>
      <Stagger className="vs-reasons">{reasons.map(({ Icon, title, text }) => <StaggerItem key={title} className="vs-reason"><span className="vs-pillar-icon"><Icon size={24} strokeWidth={1.6}/></span><div><h3>{title}</h3><p>{text}</p></div></StaggerItem>)}</Stagger>
      <Stats items={[{ value: services.length, label: "Security & networking services" }, { value: productCategories.length, label: "Product categories" }, { value: 3, label: "Customer categories" }]}/>
    </div></section>
    <CtaBand/>
  </>;
}
