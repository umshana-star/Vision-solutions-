"use client";
import { ArrowUpRight, BadgeCheck, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { RequestForm } from "@/components/RequestForm";
import { business } from "@/lib/catalog";
import { Reveal } from "./Motion";
import { SectionHead } from "./Blocks";
import { useEnquiry } from "./EnquiryContext";

export default function ContactSection({ id = "contact" }: { id?: string }) {
  const { account, productNames } = useEnquiry();
  return <section id={id} className="vs-section vs-contact" aria-labelledby="contact-title"><div className="vs-container vs-contact-grid">
    <div>
      <SectionHead id="contact-title" eyebrow="GET IN TOUCH" title="Let’s secure and connect your space." lead="Tell us what you need: CCTV, cameras, internet or networking. We’ll come back with clear advice and a quote."/>
      <Reveal delay={0.1} className="vs-contact-methods">
        <a href={`tel:${business.phone}`}><span className="vs-contact-icon"><Phone size={20}/></span><span><small>CALL US</small><strong>{business.displayPhone}</strong></span></a>
        <a href={`mailto:${business.email}`}><span className="vs-contact-icon"><Mail size={20}/></span><span><small>EMAIL US</small><strong>{business.email}</strong></span></a>
        <a href={business.whatsapp} target="_blank" rel="noreferrer noopener"><span className="vs-contact-icon vs-contact-wa"><WhatsAppIcon size={21}/></span><span><small>WHATSAPP</small><strong>{business.displayWhatsapp}<ArrowUpRight size={15}/></strong></span></a>
        <div className="vs-owner"><span className="vs-owner-avatar">AH</span><span><strong>{business.owner}</strong><small>{business.ownerRole}</small></span><BadgeCheck size={20}/></div>
      </Reveal>
    </div>
    <Reveal delay={0.15} className="vs-form-panel">
      <div className="vs-form-panel-head"><h3>Send an enquiry</h3><span><i/>We reply fast</span></div>
      <p>Complete the form, or send it straight to us on WhatsApp.</p>
      <RequestForm account={account} productNames={productNames} showWhatsApp submitLabel="Send enquiry"/>
    </Reveal>
  </div></section>;
}
