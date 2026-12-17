import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Brand, WhatsAppIcon } from "@/components/Brand";
import { business, nav, productCategories } from "@/lib/catalog";

const serviceLinks = [
  { href: "/cctv-services", label: "CCTV Camera Installation" }, { href: "/cctv-services", label: "Analog & IP Camera Systems" },
  { href: "/cctv-services", label: "Residential & Commercial CCTV" }, { href: "/cctv-services", label: "CCTV Maintenance & Repairs" },
  { href: "/networking", label: "Home Internet & Wi-Fi" }, { href: "/networking", label: "Business Internet & Networks" },
  { href: "/networking", label: "Network Cabling & Troubleshooting" },
];

export default function Footer() {
  return <footer className="vs-footer">
    <div className="vs-container">
      <div className="vs-footer-grid">
        <div className="vs-footer-brand">
          <Brand light/>
          <p>Vision Solutions is a provider of professional security, CCTV, camera sales, internet and networking solutions for homes, individuals and businesses.</p>
          <p className="vs-footer-owner"><strong>{business.owner}</strong><span>{business.ownerRole}</span></p>
        </div>
        <nav aria-label="Quick navigation"><h2>Quick navigation</h2><ul>{nav.map(n => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}<li><Link href="/dashboard">Client Portal</Link></li></ul></nav>
        <nav aria-label="Service categories"><h2>Service categories</h2><ul>{serviceLinks.map(s => <li key={s.label}><Link href={s.href}>{s.label}</Link></li>)}</ul></nav>
        <nav aria-label="Product categories"><h2>Product categories</h2><ul>{productCategories.map(c => <li key={c.slug}><Link href={`/shop?category=${c.slug}`}>{c.name}</Link></li>)}</ul></nav>
        <div><h2>Contact us</h2><ul className="vs-footer-contact">
          <li><a href={`tel:${business.phone}`}><Phone size={16}/>{business.displayPhone}</a></li>
          <li><a href={`mailto:${business.email}`}><Mail size={16}/><span>{business.email}</span></a></li>
          <li><a href={business.whatsapp} target="_blank" rel="noreferrer noopener"><WhatsAppIcon size={17}/>WhatsApp {business.displayWhatsapp}</a></li>
          <li><Link href="/contact"><MapPin size={16}/>Request a quote online<ArrowUpRight size={13}/></Link></li>
        </ul></div>
      </div>
      <div className="vs-footer-bottom"><span>© 2026 Vision Solutions. All rights reserved.</span><span className="vs-footer-slogan">See More. Feel Safer. Stay Connected.</span></div>
    </div>
  </footer>;
}
