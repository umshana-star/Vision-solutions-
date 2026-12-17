"use client";
import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, LoaderCircle, LockKeyhole, TriangleAlert } from "lucide-react";
import { WhatsAppIcon } from "@/components/Brand";
import { api, errorMessage } from "@/lib/client";
import { customerTypes, propertyTypes, serviceGroups, serviceNames, statuses, waLink } from "@/lib/catalog";
import type { Account, RequestInput, ServiceRequest } from "@/lib/types";

const clean = (value: FormDataEntryValue | null) => String(value ?? "").trim();
function readForm(form: HTMLFormElement, status?: string): RequestInput {
  const f = new FormData(form);
  const input: RequestInput = { name: clean(f.get("name")), phone: clean(f.get("phone")), email: clean(f.get("email")), customerCategory: clean(f.get("customerCategory")) || "Home", service: clean(f.get("service")), productEnquiry: clean(f.get("productEnquiry")), propertyType: clean(f.get("propertyType")) || "Residential", location: clean(f.get("location")), message: clean(f.get("message")) };
  if (status) { input.status = status; input.scheduledDate = status === "Scheduled" ? clean(f.get("scheduledDate")) : null; }
  return input;
}
export function enquiryMessage(i: RequestInput, reference?: string) {
  return [
    "Hello Vision Solutions, I'd like to make an enquiry.",
    i.name && `Name: ${i.name}`, i.phone && `Phone: ${i.phone}`, i.email && `Email: ${i.email}`,
    `Customer type: ${i.customerCategory}`, i.service && `Service: ${i.service}`, i.productEnquiry && `Product: ${i.productEnquiry}`,
    `Property: ${i.propertyType}${i.location ? ` – ${i.location}` : ""}`, i.message && `Message: ${i.message}`, reference && `Reference: ${reference}`,
  ].filter(Boolean).join("\n");
}

export function RequestForm({ initial, account, workflow = false, submitLabel = "Send enquiry", onSave, onBusy, productNames = [], showWhatsApp = false }: { initial?: Partial<RequestInput>; account?: Account | null; workflow?: boolean; submitLabel?: string; onSave?: (input: RequestInput) => Promise<void>; onBusy?: (busy: boolean) => void; productNames?: string[]; showWhatsApp?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null), listId = useId();
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [done, setDone] = useState<{ reference: string; text: string } | null>(null);
  const [status, setStatus] = useState(initial?.status || "New");
  const [category, setCategory] = useState(initial?.customerCategory || "Home");
  const [property, setProperty] = useState(initial?.propertyType || (initial?.customerCategory === "Business" ? "Commercial" : "Residential"));
  const def = (key: "name" | "email" | "phone") => initial?.[key] ?? account?.[key] ?? "";
  const legacyService = initial?.service && !serviceNames.includes(initial.service) ? initial.service : "";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return;
    const input = readForm(e.currentTarget, workflow ? status : undefined);
    setBusy(true); onBusy?.(true); setError("");
    try {
      if (onSave) await onSave(input);
      else { const result = await api<{ request: ServiceRequest }>("/api/requests", "POST", input); setDone({ reference: result.request.reference, text: enquiryMessage(input, result.request.reference) }); }
    } catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); onBusy?.(false); }
  }
  function viaWhatsApp() {
    const form = formRef.current; if (!form || !form.reportValidity()) return;
    window.open(waLink(enquiryMessage(readForm(form))), "_blank", "noopener,noreferrer");
  }

  if (done) return <div className="form-success" role="status">
    <span className="success-symbol"><Check size={30}/></span><span className="eyebrow">ENQUIRY RECEIVED</span><h3>Thank you. We’ve got it.</h3>
    <p>Our team will contact you shortly. For the fastest response, you can also send these details on WhatsApp.</p>
    <div className="reference-box"><span>Your enquiry reference</span><strong>{done.reference}</strong></div>
    <a className="button wa-button" href={waLink(done.text)} target="_blank" rel="noreferrer noopener"><WhatsAppIcon size={18}/>Continue on WhatsApp</a>
    <Link className="text-button" href={account ? "/dashboard?view=requests" : "/login?mode=register&enquiry=1"}>{account ? "View my requests" : "Create an account to track it"}<ArrowRight size={15}/></Link>
    <button type="button" className="text-button" onClick={() => setDone(null)}>Send another enquiry</button>
  </div>;

  return <form className="request-form" onSubmit={submit} ref={formRef}>
    <fieldset disabled={busy} className="form-grid">
      <label>Full name <span>*</span><input name="name" autoComplete="name" defaultValue={def("name")} required minLength={2} maxLength={100} placeholder="Your full name"/></label>
      <label>Phone number <span>*</span><input name="phone" type="tel" autoComplete="tel" defaultValue={def("phone")} required minLength={7} maxLength={32} placeholder="e.g. 075 096 5006"/></label>
      <label className="full">Email address <span>*</span><input name="email" type="email" autoComplete="email" defaultValue={def("email")} required maxLength={254} placeholder="you@example.com"/></label>
      <label>Customer category <span>*</span><select name="customerCategory" value={category} onChange={e => { setCategory(e.target.value); setProperty(e.target.value === "Business" ? "Commercial" : "Residential"); }} required>{customerTypes.map(t => <option key={t}>{t}</option>)}</select></label>
      <label>Residential or commercial property<select name="propertyType" value={property} onChange={e => setProperty(e.target.value)}>{propertyTypes.map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="full">Service required <span>*</span><select name="service" defaultValue={initial?.service || ""} required><option value="" disabled>Select a service</option>{legacyService && <option>{legacyService}</option>}{serviceGroups.map(g => <optgroup key={g.label} label={g.label}>{g.items.map(s => <option key={s}>{s}</option>)}</optgroup>)}</select></label>
      <label>Product enquiry <small>(optional)</small><input name="productEnquiry" list={listId} maxLength={160} defaultValue={initial?.productEnquiry || ""} placeholder="e.g. 4-Channel DVR Recorder"/></label>
      <datalist id={listId}>{productNames.map(n => <option key={n} value={n}/>)}</datalist>
      <label>Area or suburb<input name="location" maxLength={200} defaultValue={initial?.location || ""} placeholder="e.g. Randburg"/></label>
      <label className="full">Additional message <small>(optional)</small><textarea name="message" rows={3} maxLength={3000} defaultValue={initial?.message || ""} placeholder="Tell us about your property and what you need…"/></label>
      {workflow && <div className="workflow-fields full"><label>Request status<select value={status} onChange={e => setStatus(e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>{status === "Scheduled" && <label>Scheduled visit <span>*</span><input type="date" name="scheduledDate" defaultValue={initial?.scheduledDate || ""} required/></label>}</div>}
    </fieldset>
    {error && <div className="form-error" role="alert"><TriangleAlert size={16}/>{error}</div>}
    <div className="form-actions">
      <button type="submit" className="button primary form-submit" disabled={busy}>{busy ? <><LoaderCircle size={17} className="spin"/>Submitting…</> : <>{submitLabel}<ArrowRight size={17}/></>}</button>
      {showWhatsApp && <button type="button" className="button wa-button" onClick={viaWhatsApp} disabled={busy}><WhatsAppIcon size={18}/>Enquire on WhatsApp</button>}
    </div>
    <p className="form-note"><LockKeyhole size={12}/>{onSave ? "Changes are saved securely to your workspace." : "Your details are only used to respond to your enquiry."}</p>
  </form>;
}
