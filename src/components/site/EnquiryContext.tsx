"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ShieldCheck } from "lucide-react";
import { Dialog } from "@/components/Dialog";
import { RequestForm } from "@/components/RequestForm";
import { api } from "@/lib/client";
import type { Account, RequestInput } from "@/lib/types";
import { Btn } from "./Motion";

export type Preset = Partial<Pick<RequestInput, "service" | "productEnquiry" | "customerCategory" | "propertyType" | "message">>;
type Ctx = { open: (preset?: Preset) => void; account: Account | null; productNames: string[] };
const EnquiryCtx = createContext<Ctx | null>(null);
export function useEnquiry() {
  const value = useContext(EnquiryCtx);
  if (!value) throw new Error("useEnquiry must be used within EnquiryProvider");
  return value;
}

export function EnquiryProvider({ children, productNames }: { children: ReactNode; productNames: string[] }) {
  const [preset, setPreset] = useState<Preset | null>(null), [account, setAccount] = useState<Account | null>(null), [busy, setBusy] = useState(false), [key, setKey] = useState(0);
  useEffect(() => { api<{ account: Account | null }>("/api/auth").then(v => setAccount(v.account)).catch(() => {}); }, []);
  const open = useCallback((next: Preset = {}) => { setKey(k => k + 1); setPreset(next); }, []);
  const value = useMemo(() => ({ open, account, productNames }), [open, account, productNames]);
  return <EnquiryCtx.Provider value={value}>
    {children}
    {preset && <Dialog dark title="Request a quote" onClose={() => setPreset(null)} locked={busy}>
      <div className="dialog-content">
        <div className="dialog-symbol"><ShieldCheck size={24}/></div>
        <div className="eyebrow"><i/>FREE, NO-OBLIGATION QUOTE</div>
        <h2>Request a quote.</h2>
        <p className="dialog-description">Tell us what you need. We’ll respond with clear advice and a quote for your property.</p>
        <RequestForm key={key} initial={preset} account={account} productNames={productNames} showWhatsApp onBusy={setBusy}/>
      </div>
    </Dialog>}
  </EnquiryCtx.Provider>;
}

export function QuoteButton({ preset, children, variant = "primary", size = "md", className }: { preset?: Preset; children: ReactNode; variant?: "primary" | "ghost"; size?: "md" | "lg"; className?: string }) {
  const { open } = useEnquiry();
  return <Btn variant={variant} size={size} className={className} onClick={() => open(preset)}>{children}</Btn>;
}
