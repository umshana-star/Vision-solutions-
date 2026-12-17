"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCheck, LoaderCircle, LockKeyhole, Save, ShieldCheck, TriangleAlert } from "lucide-react";
import { api, errorMessage, initials } from "@/lib/client";
import type { Account, Property, PropertyInput } from "@/lib/types";
export function PropertyForm({ property, onSave, onBusy }: { property?: Property; onSave: (input: PropertyInput) => Promise<void>; onBusy: (busy: boolean) => void }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); if (busy) return; const data = new FormData(e.currentTarget); setBusy(true); onBusy(true); setError(""); try { await onSave({ name: String(data.get("name") || "").trim(), type: String(data.get("type")), address: String(data.get("address") || "").trim(), cameras: Number(data.get("cameras")), notes: String(data.get("notes") || "").trim() }); } catch (e) { setError(errorMessage(e)); } finally { setBusy(false); onBusy(false); } }
  return <form className="request-form" onSubmit={submit}><fieldset className="form-grid" disabled={busy}><label className="full">Property name <span>*</span><input name="name" required minLength={2} maxLength={100} defaultValue={property?.name} placeholder="e.g. Family home"/></label><label>Property type<select name="type" defaultValue={property?.type || "Residential"}><option>Residential</option><option>Commercial</option></select></label><label>Installed cameras<input name="cameras" type="number" min={0} max={10000} step={1} required defaultValue={property?.cameras ?? 0}/></label><label className="full">Street address or location <span>*</span><input name="address" required minLength={3} maxLength={200} defaultValue={property?.address} placeholder="Street address, suburb"/></label><label className="full">Property notes <small>(optional)</small><textarea name="notes" rows={3} maxLength={2000} defaultValue={property?.notes} placeholder="Access details, camera locations, or helpful information…"/></label></fieldset>{error && <div className="form-error" role="alert"><TriangleAlert size={15}/>{error}</div>}<button disabled={busy} className="button primary form-submit">{busy ? <LoaderCircle className="spin" size={16}/> : <Save size={16}/>} {busy ? "Saving…" : property ? "Save property changes" : "Add property"}</button></form>;
}
function PasswordForm({ onDone }: { onDone: () => void }) {
  const formRef = useRef<HTMLFormElement>(null), [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return;
    const data = new FormData(e.currentTarget), current = String(data.get("currentPassword") || ""), next = String(data.get("newPassword") || ""), confirm = String(data.get("confirmPassword") || "");
    if (next !== confirm) { setError("The new passwords do not match."); return; }
    setBusy(true); setError("");
    try { await api("/api/account/password", "POST", { currentPassword: current, newPassword: next }); formRef.current?.reset(); onDone(); }
    catch (err) { setError(errorMessage(err)); } finally { setBusy(false); }
  }
  return <form className="account-form" onSubmit={submit} ref={formRef}>
    <fieldset disabled={busy} className="form-grid">
      <label className="full">Current password<input name="currentPassword" type="password" autoComplete="current-password" required maxLength={256}/></label>
      <label>New password<input name="newPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={256}/><small>At least 8 characters.</small></label>
      <label>Confirm new password<input name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={256}/></label>
    </fieldset>
    {error && <div className="form-error" role="alert"><TriangleAlert size={15}/>{error}</div>}
    <button disabled={busy} className="button primary">{busy ? <LoaderCircle className="spin" size={16}/> : <LockKeyhole size={16}/>} {busy ? "Updating…" : "Update password"}</button>
  </form>;
}

export function AccountForm({ account, onSave, onPasswordChanged }: { account: Account; onSave: (name: string, phone: string) => Promise<void>; onPasswordChanged: () => void }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const data = new FormData(e.currentTarget); setBusy(true); setError(""); try { await onSave(String(data.get("name") || "").trim(), String(data.get("phone") || "").trim()); } catch (e) { setError(errorMessage(e)); } finally { setBusy(false); } }
  return <div className="account-columns"><div className="account-stack"><section className="workspace-panel profile-panel"><div className="profile-heading"><span className="avatar avatar-large">{initials(account.name)}</span><div><h3>{account.name}</h3><p>{account.isDemo ? "Demo client" : account.role === "owner" ? "Business owner" : "Vision Solutions client"}</p></div></div><form className="account-form" onSubmit={submit}><fieldset disabled={busy} className="form-grid"><label className="full">Full name<input name="name" required minLength={2} maxLength={100} defaultValue={account.name}/></label><label className="full">Email address<input name="email" type="email" value={account.email} disabled readOnly/><small>Your account sign-in address.</small></label><label className="full">Phone number<input name="phone" type="tel" maxLength={32} defaultValue={account.phone} placeholder="Your contact number"/></label></fieldset>{error && <div className="form-error" role="alert">{error}</div>}<button disabled={busy} className="button primary">{busy ? <LoaderCircle className="spin" size={16}/> : <CheckCheck size={16}/>} {busy ? "Saving…" : "Save changes"}</button></form></section>{!account.isDemo && <section className="workspace-panel profile-panel"><h3 className="panel-subtitle">Change password</h3><p className="panel-note">Updating your password signs out any other devices where you are signed in.</p><PasswordForm onDone={onPasswordChanged}/></section>}</div><aside className="workspace-panel privacy-note"><div className="dialog-symbol"><ShieldCheck size={22}/></div><h3>{account.isDemo ? "Your private demo" : "Your private workspace"}</h3><p>{account.isDemo ? "These sample records belong only to this demo session. You can safely create, edit, and delete them without affecting any real client information." : "Your service requests and property details are protected by your account. Our team uses your contact information to coordinate your security services."}</p><div className="privacy-chip"><span className="online-dot"/>Secure session</div></aside></div>;
}
