"use client";
import Image from "next/image";
import { useMemo, useState, type FormEvent } from "react";
import { LoaderCircle, Package, Pencil, Plus, Save, Search, Trash2, TriangleAlert } from "lucide-react";
import { Dialog } from "@/components/Dialog";
import { api, errorMessage } from "@/lib/client";
import { categoryBySlug, formatPrice, productCategories } from "@/lib/catalog";
import type { Product } from "@/lib/types";

type Values = { name: string; category: string; description: string; price: string; imageUrl: string; featured: boolean; published: boolean };
type Modal = { kind: "form"; record?: Product } | { kind: "delete"; record: Product } | null;
const imageFor = (p: Product) => p.imageUrl || categoryBySlug(p.category)?.image || "/images/shop-ip.webp";

function ProductForm({ record, onSave, onBusy }: { record?: Product; onSave: (values: Values) => Promise<void>; onBusy: (busy: boolean) => void }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return; const f = new FormData(e.currentTarget);
    setBusy(true); onBusy(true); setError("");
    try { await onSave({ name: String(f.get("name") || "").trim(), category: String(f.get("category")), description: String(f.get("description") || "").trim(), price: String(f.get("price") || "").trim(), imageUrl: String(f.get("imageUrl") || "").trim(), featured: f.get("featured") === "on", published: f.get("published") === "on" }); }
    catch (err) { setError(errorMessage(err)); } finally { setBusy(false); onBusy(false); }
  }
  return <form className="request-form" onSubmit={submit}>
    <fieldset className="form-grid" disabled={busy}>
      <label className="full">Product name <span>*</span><input name="name" required minLength={2} maxLength={120} defaultValue={record?.name} placeholder="e.g. 4MP IP Bullet Camera"/></label>
      <label>Category <span>*</span><select name="category" defaultValue={record?.category || productCategories[0].slug}>{productCategories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
      <label>Price in rand <small>(optional)</small><input name="price" type="number" min={0} step="0.01" defaultValue={record?.priceCents != null ? record.priceCents / 100 : ""} placeholder="Leave blank for “Price on request”"/></label>
      <label className="full">Description<textarea name="description" rows={3} maxLength={1200} defaultValue={record?.description} placeholder="Key features, suitable use and any notes for customers…"/></label>
      <label className="full">Image link <small>(optional)</small><input name="imageUrl" maxLength={500} defaultValue={record?.imageUrl} placeholder="https://…  (leave blank to use the category photo)"/><span className="hint">Use a direct https:// link to a product photo.</span></label>
      <label className="check-row"><input type="checkbox" name="published" defaultChecked={record ? record.published : true}/><span>Published<small>Visible in the shop</small></span></label>
      <label className="check-row"><input type="checkbox" name="featured" defaultChecked={record?.featured}/><span>Featured<small>Show on the homepage</small></span></label>
    </fieldset>
    {error && <div className="form-error" role="alert"><TriangleAlert size={15}/>{error}</div>}
    <button disabled={busy} className="button primary form-submit">{busy ? <LoaderCircle className="spin" size={16}/> : <Save size={16}/>} {busy ? "Saving…" : record ? "Save product" : "Add product"}</button>
  </form>;
}

export function ProductManager({ initial, onToast }: { initial: Product[]; onToast: (message: string) => void }) {
  const [items, setItems] = useState(initial), [modal, setModal] = useState<Modal>(null), [busy, setBusy] = useState(false), [search, setSearch] = useState(""), [deleteError, setDeleteError] = useState("");
  const list = useMemo(() => items.filter(p => `${p.name} ${categoryBySlug(p.category)?.name ?? ""}`.toLowerCase().includes(search.trim().toLowerCase())), [items, search]);

  async function save(values: Values, original?: Product) {
    const tempId = original?.id ?? crypto.randomUUID(), now = new Date().toISOString(), cents = values.price === "" ? null : Math.round(Number(values.price) * 100);
    const optimistic: Product = { id: tempId, name: values.name, category: values.category, description: values.description, priceCents: cents !== null && Number.isFinite(cents) ? cents : null, imageUrl: values.imageUrl, featured: values.featured, published: values.published, sortOrder: original?.sortOrder ?? -1, createdAt: original?.createdAt ?? now, updatedAt: now };
    setItems(old => original ? old.map(x => x.id === original.id ? optimistic : x) : [optimistic, ...old]);
    try {
      const { product } = await api<{ product: Product }>(`/api/products${original ? `/${original.id}` : ""}`, original ? "PATCH" : "POST", values);
      setItems(old => old.map(x => x.id === tempId ? product : x)); setModal(null); onToast(original ? "Product updated." : "Product added to the shop.");
    } catch (e) { setItems(old => original ? old.map(x => x.id === original.id ? original : x) : old.filter(x => x.id !== tempId)); throw e; }
  }
  async function remove(record: Product) {
    if (busy) return; const before = items; setBusy(true); setDeleteError(""); setItems(old => old.filter(x => x.id !== record.id));
    try { await api(`/api/products/${record.id}`, "DELETE"); setModal(null); onToast("Product deleted."); }
    catch (e) { setItems(before); setDeleteError(errorMessage(e)); } finally { setBusy(false); }
  }

  return <>
    <section className="workspace-panel">
      <div className="request-toolbar">
        <label className="search-box"><Search size={16}/><input aria-label="Search products" placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)}/></label>
        <button className="button primary" onClick={() => setModal({ kind: "form" })}><Plus size={16}/>Add product</button>
      </div>
      {list.length === 0 ? <div className="empty-state"><span className="empty-symbol"><Package size={27}/></span><h3>{items.length ? "No matching products" : "Your shop is empty"}</h3><p>{items.length ? "Try a different search term." : "Add your first product to display it in the Camera Shop."}</p>{!items.length && <button className="button secondary" onClick={() => setModal({ kind: "form" })}><Plus size={15}/>Add a product</button>}</div>
      : <div className="table-wrap"><table className="request-table"><thead><tr><th>Product</th><th className="property-col">Price</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
        {list.map(p => <tr key={p.id}>
          <td><div className="request-cell"><span className="product-thumb"><Image src={imageFor(p)} alt="" fill sizes="46px" unoptimized={imageFor(p).startsWith("http")}/></span><span><strong>{p.name}</strong><small>{categoryBySlug(p.category)?.name}</small></span></div></td>
          <td className="property-col"><span className="table-main">{p.priceCents == null ? "Price on request" : formatPrice(p.priceCents)}</span></td>
          <td><span className={`status-badge ${p.published ? "status-completed" : "status-in-review"}`}><i/>{p.published ? "Published" : "Hidden"}</span>{p.featured && <span className="status-badge" style={{ marginLeft: 6 }}>Featured</span>}</td>
          <td><div className="row-actions"><button className="icon-button" aria-label={`Edit ${p.name}`} onClick={() => setModal({ kind: "form", record: p })}><Pencil size={14}/></button><button className="icon-button" aria-label={`Delete ${p.name}`} onClick={() => { setDeleteError(""); setModal({ kind: "delete", record: p }); }}><Trash2 size={14}/></button></div></td>
        </tr>)}
      </tbody></table></div>}
      <div className="table-footer">{items.length} {items.length === 1 ? "product" : "products"} · {items.filter(p => p.published).length} published</div>
    </section>

    {modal?.kind === "form" && <Dialog title={modal.record ? "Edit product" : "Add product"} onClose={() => setModal(null)} locked={busy}><div className="dialog-content"><div className="dialog-symbol"><Package size={22}/></div><div className="eyebrow"><i/>CAMERA SHOP</div><h2>{modal.record ? "Edit product." : "Add a product."}</h2><p className="dialog-description">Changes appear on the public Camera Shop straight away.</p><ProductForm record={modal.record} onBusy={setBusy} onSave={v => save(v, modal.record)}/></div></Dialog>}
    {modal?.kind === "delete" && <Dialog title="Delete product" onClose={() => setModal(null)} locked={busy}><div className="dialog-content"><div className="dialog-symbol delete-symbol"><Trash2 size={22}/></div><h2>Delete this product?</h2><p className="dialog-description"><strong>{modal.record.name}</strong> will be permanently removed from the shop. This cannot be undone.</p>{deleteError && <div className="form-error" role="alert">{deleteError}</div>}<div className="record-actions"><button className="button secondary" disabled={busy} onClick={() => setModal(null)}>Keep product</button><button className="button danger" disabled={busy} onClick={() => void remove(modal.record)}>{busy ? <LoaderCircle size={15} className="spin"/> : <Trash2 size={15}/>}Delete product</button></div></div></Dialog>}
  </>;
}
