"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ArrowUpRight, ChevronRight, ClipboardCheck, Hammer, LifeBuoy, Phone, Ruler } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { business } from "@/lib/catalog";
import { Btn, Reveal, Stagger, StaggerItem, ease } from "./Motion";
import { QuoteButton } from "./EnquiryContext";

export function SectionHead({ eyebrow, title, lead, id, align = "left", children }: { eyebrow: string; title: ReactNode; lead?: string; id?: string; align?: "left" | "center"; children?: ReactNode }) {
  return <Reveal className={`vs-head vs-head-${align}`}><span className="vs-eyebrow">{eyebrow}</span><h2 id={id} className="vs-h2">{title}</h2>{lead && <p className="vs-lead">{lead}</p>}{children}</Reveal>;
}

export function PageHero({ crumb, eyebrow, title, lead, image, children }: { crumb: string; eyebrow: string; title: ReactNode; lead: string; image: string; children?: ReactNode }) {
  return <section className="vs-page-hero">
    <div className="vs-page-hero-bg" aria-hidden="true"><motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }} className="vs-page-hero-img"><Image src={image} alt="" fill priority sizes="100vw"/></motion.div></div>
    <div className="vs-hero-grid" aria-hidden="true"/>
    <div className="vs-container">
      <motion.div className="vs-page-hero-copy" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
        <nav aria-label="Breadcrumb" className="vs-crumbs"><Link href="/">Home</Link><ChevronRight size={13}/><span aria-current="page">{crumb}</span></nav>
        <span className="vs-eyebrow">{eyebrow}</span>
        <h1 className="vs-page-title">{title}</h1>
        <p className="vs-lead">{lead}</p>
        {children && <div className="vs-page-actions">{children}</div>}
      </motion.div>
    </div>
  </section>;
}

const defaultSteps = [
  { Icon: ClipboardCheck, title: "Consult", text: "Tell us what you need. We assess your property, goals and budget." },
  { Icon: Ruler, title: "Plan & quote", text: "You receive a clear recommendation and quote, with no jargon and no pressure." },
  { Icon: Hammer, title: "Install", text: "We install, configure and test everything to a professional standard." },
  { Icon: LifeBuoy, title: "Support", text: "We walk you through your system and stay on hand for servicing and support." },
];
export function ProcessSteps({ title = "A simple, professional process.", lead = "From first conversation to final handover, you always know what happens next." }: { title?: string; lead?: string }) {
  return <section className="vs-section" aria-labelledby="process-title"><div className="vs-container">
    <SectionHead id="process-title" eyebrow="HOW IT WORKS" title={title} lead={lead} align="center"/>
    <Stagger className="vs-steps">{defaultSteps.map(({ Icon, title: t, text }, i) => <StaggerItem key={t} className="vs-step"><span className="vs-step-num">0{i + 1}</span><span className="vs-step-icon"><Icon size={24} strokeWidth={1.6}/></span><h3>{t}</h3><p>{text}</p></StaggerItem>)}</Stagger>
  </div></section>;
}

export function CtaBand({ title = "Secure Today... Live Worry-Free Tomorrow!", lead = "Tell us what you need and receive clear advice and a quote for CCTV, security cameras, internet or networking." }: { title?: string; lead?: string }) {
  return <section className="vs-cta" aria-labelledby="cta-title"><div className="vs-container"><Reveal className="vs-cta-inner">
    <div className="vs-cta-glow" aria-hidden="true"/>
    <span className="vs-eyebrow">READY WHEN YOU ARE</span>
    <h2 id="cta-title" className="vs-cta-title">{title}</h2>
    <p className="vs-lead">{lead}</p>
    <div className="vs-cta-actions">
      <QuoteButton size="lg" preset={{}}>Request a Quote<ArrowUpRight size={18}/></QuoteButton>
      <Btn variant="whatsapp" size="lg" href={business.whatsapp} external><WhatsAppIcon size={19}/>WhatsApp Us</Btn>
      <Btn variant="ghost" size="lg" href={`tel:${business.phone}`}><Phone size={18}/>{business.displayPhone}</Btn>
    </div>
  </Reveal></div></section>;
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null), inView = useInView(ref, { once: true, margin: "-40px" }), [n, setN] = useState(0);
  useEffect(() => { if (!inView) return; const controls = animate(0, to, { duration: 1.6, ease, onUpdate: v => setN(Math.round(v)) }); return () => controls.stop(); }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}
export function Stats({ items }: { items: { value: number; label: string }[] }) {
  return <Stagger className="vs-stats">{items.map(s => <StaggerItem key={s.label} className="vs-stat"><strong><CountUp to={s.value}/><em>+</em></strong><span>{s.label}</span></StaggerItem>)}</Stagger>;
}
