"use client";
import type { ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { WhatsAppIcon } from "@/components/Brand";
import { business } from "@/lib/catalog";
import { EnquiryProvider } from "./EnquiryContext";
import Header from "./Header";
import Footer from "./Footer";
import "./site.css";

export default function SiteShell({ children, productNames }: { children: ReactNode; productNames: string[] }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });
  return <MotionConfig reducedMotion="user">
    <EnquiryProvider productNames={productNames}>
      <div className="vs-site">
        <a className="skip-link" href="#main">Skip to content</a>
        <motion.div className="vs-progress" style={{ scaleX }} aria-hidden="true"/>
        <Header/>
        <main id="main">{children}</main>
        <Footer/>
        <motion.a className="vs-wa-float" href={business.whatsapp} target="_blank" rel="noreferrer noopener" aria-label="Chat with Vision Solutions on WhatsApp" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}><span className="vs-wa-ring" aria-hidden="true"/><WhatsAppIcon size={26}/><span className="vs-wa-label">WhatsApp us</span></motion.a>
      </div>
    </EnquiryProvider>
  </MotionConfig>;
}
