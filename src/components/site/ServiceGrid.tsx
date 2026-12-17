"use client";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/Brand";
import type { ServiceItem } from "@/lib/catalog";
import { Stagger, StaggerItem } from "./Motion";
import { useEnquiry } from "./EnquiryContext";

function ServiceCard({ service, index, detailed }: { service: ServiceItem; index: number; detailed: boolean }) {
  const { open } = useEnquiry(), business = service.audience === "Business" || service.id === "commercial-cctv";
  return <article className="vs-card">
    <div className="vs-card-media"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"/><span className="vs-card-num">{String(index + 1).padStart(2, "0")}</span><span className="vs-card-icon"><ServiceIcon id={service.id} size={20}/></span></div>
    <div className="vs-card-body">
      <span className="vs-card-tag">{service.label}</span>
      <h3>{service.name}</h3>
      <p>{service.short}</p>
      {detailed && <ul className="vs-card-list">{service.features.map(f => <li key={f}><Check size={15}/>{f}</li>)}</ul>}
      <button className="vs-card-link" onClick={() => open({ service: service.name, customerCategory: business ? "Business" : "Home", propertyType: business ? "Commercial" : "Residential" })}>Request this service<ArrowUpRight size={16}/></button>
    </div>
  </article>;
}
export function ServiceGrid({ items, detailed = false }: { items: ServiceItem[]; detailed?: boolean }) {
  return <Stagger className="vs-grid vs-grid-3">{items.map((s, i) => <StaggerItem key={s.id} className="vs-grid-item"><ServiceCard service={s} index={i} detailed={detailed}/></StaggerItem>)}</Stagger>;
}
