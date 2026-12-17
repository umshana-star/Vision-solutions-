import Link from "next/link";
import { Activity, Antenna, Building2, Cable, Cctv, Globe, Headset, House, Network, Radio, Router, ServerCog, Settings2, Wifi, Wrench } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand${light ? " brand-light" : ""}`} aria-label="Vision Solutions home">
    <svg viewBox="0 0 68 48" className="brand-eye" fill="none" aria-hidden="true">
      <path d="M2 26C13 9 27 3 38 5c12 2 21 10 29 20C49 12 38 10 27 13 16 15 9 21 2 26Z" fill={light ? "#70B9FF" : "#1168DF"}/>
      <path d="M2 26c12 4 19 10 31 10 14 0 25-6 34-13C56 37 43 43 31 41 18 39 10 33 2 26Z" fill={light ? "#DCEBFF" : "#092E65"}/>
      <circle cx="34" cy="23.5" r="12.7" fill={light ? "#65B8FF" : "#0878E8"}/><circle cx="34" cy="23.5" r="8.8" fill="#073C82"/><circle cx="34" cy="23.5" r="5.3" fill="#071C37"/><circle cx="37.7" cy="19.2" r="3" fill="white"/><circle cx="29.9" cy="27.2" r="1.4" fill="#8EDAFF"/>
    </svg>
    <span className="brand-type"><strong>VISION</strong><span>SOLUTIONS</span></span>
  </Link>;
}
export function WhatsAppIcon({ size = 22 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.4 3.6a11 11 0 0 0-17.3 13L1.6 22.3l5.9-1.5A11 11 0 0 0 20.4 3.6Z" stroke="currentColor" strokeWidth="1.8"/><path d="M8.2 6.5c-.4-.1-1 .1-1.4.7-.7 1-.7 2.2 0 3.6 1.4 2.7 3.8 5.1 6.7 6.2 1.1.4 2.4.7 3.4-.2.6-.4 1-1.6.9-2-.1-.3-2.5-1.5-2.8-1.4-.5.1-.8 1.2-1.3 1.2-1.1-.2-2.3-1-3.3-2-1-1-1.5-1.9-1.4-2.3.1-.4 1-.9 1-1.4 0-.4-.9-2.2-1-2.4-.2-.2-.5-.1-.8 0Z" fill="currentColor"/></svg>; }
const serviceIcons = { "cctv-installation": Wrench, "analog-systems": Cctv, "ip-systems": Radio, "residential-cctv": House, "commercial-cctv": Building2, "cctv-maintenance": Settings2, "home-internet": Globe, "home-wifi": Wifi, "home-network": Network, "router-config": Router, "wifi-coverage": Antenna, "business-internet": Globe, "business-network": Network, "office-infrastructure": ServerCog, "network-cabling": Cable, "network-troubleshooting": Activity } as const;
export function ServiceIcon({ id, size = 20, className }: { id: string; size?: number; className?: string }) {
  const Icon = (serviceIcons as Record<string, typeof Cctv>)[id] || Headset;
  return <Icon size={size} strokeWidth={1.7} className={className} aria-hidden="true"/>;
}
