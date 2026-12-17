"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Cctv, Network, Router, ShieldCheck, Wifi } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { business } from "@/lib/catalog";
import { Btn, ease } from "./Motion";
import { QuoteButton } from "./EnquiryContext";

const lines = ["SEE MORE.", "FEEL SAFER.", "STAY CONNECTED."];
const floating = [{ Icon: Wifi, cls: "vs-fi-1" }, { Icon: Cctv, cls: "vs-fi-2" }, { Icon: Router, cls: "vs-fi-3" }, { Icon: ShieldCheck, cls: "vs-fi-4" }, { Icon: Network, cls: "vs-fi-5" }];

function useClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-ZA", { hour12: false }));
    const first = setTimeout(tick, 0), id = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  return time;
}
function Float({ children, className, delay = 0, depth = 12 }: { children: ReactNode; className: string; delay?: number; depth?: number }) {
  return <motion.div className={className} initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, -depth, 0] }} transition={{ opacity: { duration: 0.9, delay: 0.9 + delay * 0.3 }, y: { duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay } }}>{children}</motion.div>;
}

export default function Hero() {
  const reduce = useReducedMotion(), ref = useRef<HTMLElement>(null), time = useClock();
  const [video, setVideo] = useState(false), [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]), copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Load the background video after first paint, only on larger screens and when motion/data saving allows it.
  useEffect(() => {
    const timer = setTimeout(() => {
      const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
      if (!reduce && window.matchMedia("(min-width: 768px)").matches && !nav.connection?.saveData) setVideo(true);
    }, 900);
    return () => clearTimeout(timer);
  }, [reduce]);

  return <section className="vs-hero" ref={ref} aria-labelledby="hero-title">
    <motion.div className="vs-hero-bg" style={{ y: reduce ? 0 : bgY }} aria-hidden="true">
      <motion.div className="vs-hero-kb" animate={reduce ? undefined : { scale: [1, 1.1] }} transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}>
        <Image src="/images/security-hero.webp" alt="" fill priority sizes="100vw" className="vs-hero-img"/>
      </motion.div>
      {video && <video className={`vs-hero-video${ready ? " is-ready" : ""}`} src="/video/hero-control-room.mp4" autoPlay muted loop playsInline preload="auto" onCanPlay={() => setReady(true)} tabIndex={-1}/>}
    </motion.div>
    <div className="vs-hero-shade" aria-hidden="true"/><div className="vs-hero-grid" aria-hidden="true"/><div className="vs-scan" aria-hidden="true"/>
    <div className="vs-fi-layer" aria-hidden="true">{floating.map(({ Icon, cls }, i) => <Float key={cls} className={`vs-fi ${cls}`} delay={i * 0.8} depth={9 + i * 2}><Icon size={22} strokeWidth={1.7}/></Float>)}</div>

    <div className="vs-container vs-hero-inner">
      <motion.div className="vs-hero-copy" style={{ opacity: reduce ? 1 : copyOpacity }}>
        <motion.div className="vs-hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}><span className="vs-live-dot"/>YOUR SECURITY. OUR PRIORITY.</motion.div>
        <h1 id="hero-title" className="vs-hero-title">{lines.map((line, i) => <span className="vs-line" key={line}><motion.span className={`vs-line-inner${i === 2 ? " vs-grad" : ""}`} initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.95, ease, delay: 0.25 + i * 0.16 }}>{line}</motion.span></span>)}</h1>
        <motion.p className="vs-hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.85 }}>Professional CCTV, security camera sales, internet installation and networking solutions for homes and businesses.</motion.p>
        <motion.div className="vs-hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.02 }}>
          <QuoteButton size="lg" preset={{}}>Request a Quote</QuoteButton>
          <Btn variant="ghost" size="lg" href="/cctv-services">Explore Our Services</Btn>
          <Btn variant="whatsapp" size="lg" href={business.whatsapp} external><WhatsAppIcon size={19}/>WhatsApp Us</Btn>
        </motion.div>
        <motion.ul className="vs-hero-chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 1.3 }}>
          {["CCTV Installation", "Camera Sales", "Internet Installation", "Networking"].map(t => <li key={t}>{t}</li>)}
        </motion.ul>
      </motion.div>

      <div className="vs-hero-visual" aria-hidden="true">
        <motion.div className="vs-orbit vs-orbit-1" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }}/>
        <motion.div className="vs-orbit vs-orbit-2" animate={reduce ? undefined : { rotate: -360 }} transition={{ duration: 100, repeat: Infinity, ease: "linear" }}/>
        <Float className="vs-fc vs-fc-cam" delay={0.2} depth={10}>
          <div className="vs-fc-head"><span><Cctv size={13}/>CAM 01 · FRONT GATE</span><span className="vs-rec"><i/>REC</span></div>
          <div className="vs-fc-thumb"><Image src="/images/shop-outdoor.webp" alt="" fill sizes="280px"/><span className="vs-fc-time">{time || "--:--:--"}</span><span className="vs-fc-corner vs-c1"/><span className="vs-fc-corner vs-c2"/><span className="vs-fc-corner vs-c3"/><span className="vs-fc-corner vs-c4"/></div>
        </Float>
        <Float className="vs-fc vs-fc-net" delay={1.4} depth={14}>
          <div className="vs-fc-head"><span><Wifi size={13}/>NETWORK</span><span className="vs-online">ONLINE</span></div>
          <div className="vs-net-row"><div className="vs-bars">{[0, 1, 2, 3, 4].map(i => <motion.i key={i} animate={reduce ? undefined : { scaleY: [0.35, 1, 0.55, 0.9, 0.35] }} transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}/>)}</div><div><strong>Stable connection</strong><small>Wi-Fi coverage: excellent</small></div></div>
        </Float>
        <Float className="vs-fc vs-fc-alert" delay={2.4} depth={8}>
          <span className="vs-alert-icon"><ShieldCheck size={18}/></span><div><strong>Motion detected</strong><small>Driveway · alert sent to phone</small></div>
        </Float>
      </div>
    </div>
    <a className="vs-scroll" href="#customers" aria-label="Scroll to explore"><span>SCROLL</span><motion.i animate={reduce ? undefined : { y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}><ArrowDown size={14}/></motion.i></a>
  </section>;
}
