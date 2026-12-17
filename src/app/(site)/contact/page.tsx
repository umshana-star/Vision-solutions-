import type { Metadata } from "next";
import { PageHero } from "@/components/site/Blocks";
import ContactSection from "@/components/site/ContactSection";
import { Btn } from "@/components/site/Motion";
import { WhatsAppIcon } from "@/components/Brand";
import { business } from "@/lib/catalog";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Vision Solutions on 075 096 5006, WhatsApp +27 75 096 5006 or email hlatshwayoandile705@gmail.com, or send an online enquiry for a free quote." };

export default function ContactPage() {
  return <>
    <PageHero crumb="Contact" eyebrow="CONTACT VISION SOLUTIONS" title={<>Let’s talk about <span className="vs-grad">your project.</span></>} lead="Call, WhatsApp, email or send an enquiry. We’ll respond with clear advice and a quote." image="/images/security-hero.webp">
      <Btn size="lg" href={`tel:${business.phone}`}>Call {business.displayPhone}</Btn><Btn variant="whatsapp" size="lg" href={business.whatsapp} external><WhatsAppIcon size={19}/>WhatsApp</Btn>
    </PageHero>
    <ContactSection id="enquiry"/>
  </>;
}
