"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Mail, Menu, Phone, UserRound, X } from "lucide-react";
import { Brand, WhatsAppIcon } from "@/components/Brand";
import { business, nav } from "@/lib/catalog";
import { Btn } from "./Motion";
import { useEnquiry } from "./EnquiryContext";

export default function Header() {
  const pathname = usePathname(), { open } = useEnquiry();
  const [scrolled, setScrolled] = useState(false), [menu, setMenu] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", v => setScrolled(v > 24));
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow; document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const resize = () => { if (window.innerWidth >= 1240) setMenu(false); };
    document.addEventListener("keydown", key); window.addEventListener("resize", resize);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", key); window.removeEventListener("resize", resize); };
  }, [menu]);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return <><header className={`vs-header${scrolled || menu ? " is-scrolled" : ""}`}>
    <div className="vs-container vs-header-inner">
      <Brand light/>
      <nav className="vs-nav" aria-label="Main navigation">
        {nav.map(item => <Link key={item.href} href={item.href} className={`vs-nav-link${active(item.href) ? " is-active" : ""}`} aria-current={active(item.href) ? "page" : undefined}>{item.label}{active(item.href) && <motion.span layoutId="vs-nav-pill" className="vs-nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }}/>}</Link>)}
      </nav>
      <div className="vs-header-actions">
        <Link href="/dashboard" className="vs-portal" aria-label="Client portal"><UserRound size={18}/><span>Client Portal</span></Link>
        <Btn className="vs-header-quote" onClick={() => open()}>Get a Quote<ArrowUpRight size={16}/></Btn>
        <button className="vs-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>{menu ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </div>
  </header>
    <AnimatePresence>
      {menu && <motion.div id="mobile-menu" className="vs-mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <motion.nav className="vs-mobile-nav" aria-label="Mobile navigation" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}>
          {nav.map((item, i) => <motion.div key={item.href} variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}><Link href={item.href} className={active(item.href) ? "is-active" : ""} onClick={() => setMenu(false)}><span>0{i + 1}</span>{item.label}<ArrowUpRight size={18}/></Link></motion.div>)}
        </motion.nav>
        <div className="vs-mobile-actions">
          <Btn size="lg" onClick={() => { setMenu(false); open(); }}>Get a Quote<ArrowUpRight size={18}/></Btn>
          <div className="vs-mobile-contact">
            <a href={`tel:${business.phone}`}><Phone size={17}/>{business.displayPhone}</a>
            <a href={business.whatsapp} target="_blank" rel="noreferrer noopener"><WhatsAppIcon size={18}/>WhatsApp</a>
            <a href={`mailto:${business.email}`}><Mail size={17}/>Email us</a>
            <Link href="/dashboard" onClick={() => setMenu(false)}><UserRound size={17}/>Client Portal</Link>
          </div>
        </div>
      </motion.div>}
    </AnimatePresence>
  </>;
}
