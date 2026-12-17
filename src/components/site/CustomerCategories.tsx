"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { customerCategories } from "@/lib/catalog";
import { SectionHead } from "./Blocks";
import { Stagger, StaggerItem } from "./Motion";
import { useEnquiry } from "./EnquiryContext";

export default function CustomerCategories() {
  const { open } = useEnquiry(), [active, setActive] = useState<number | null>(null);
  const cols = active === null ? "1fr 1fr 1fr" : [0, 1, 2].map(i => i === active ? "1.55fr" : "0.85fr").join(" ");
  return <section id="customers" className="vs-section" aria-labelledby="customers-title"><div className="vs-container">
    <SectionHead id="customers-title" eyebrow="WHO WE PROTECT" title="Security and connectivity, built around you." lead="Whether you’re protecting a home, yourself or a business, we design a solution that fits your property and your budget."/>
    <Stagger className="vs-cat-row" style={{ "--cols": cols } as CSSProperties}>
      {customerCategories.map((c, i) => <StaggerItem key={c.id} className="vs-cat-cell">
        <article className={`vs-cat${active === i ? " is-active" : ""}${active !== null && active !== i ? " is-dim" : ""}`} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
          <div className="vs-cat-media"><Image src={c.image} alt={c.alt} fill sizes="(max-width: 1000px) 100vw, 45vw"/></div>
          <div className="vs-cat-shade" aria-hidden="true"/>
          <div className="vs-cat-body">
            <span className="vs-card-tag">{c.label}</span>
            <h3>{c.name}</h3>
            <p>{c.short}</p>
            <ul className="vs-cat-points">{c.points.map(p => <li key={p}><Check size={15}/>{p}</li>)}</ul>
            <button className="vs-cat-btn" onClick={() => open({ customerCategory: c.id, service: c.service, propertyType: c.property })}>Enquire about {c.id === "Individual" ? "personal" : c.id.toLowerCase()} security<ArrowUpRight size={17}/></button>
          </div>
        </article>
      </StaggerItem>)}
    </Stagger>
  </div></section>;
}
