"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
export function Dialog({ title, children, onClose, wide = false, locked = false, dark = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean; locked?: boolean; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null); const close = useRef(onClose); const lock = useRef(locked);
  useEffect(() => { close.current = onClose; lock.current = locked; }, [onClose, locked]);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null; const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lock.current) close.current();
      if (e.key !== "Tab") return;
      const focusable = Array.from(ref.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]') || []).filter(n => n.offsetParent !== null);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || document.activeElement === ref.current)) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", key); prev?.focus({ preventScroll: true }); };
  }, []);
  return createPortal(<div className={`dialog-backdrop${dark ? " on-dark" : ""}`} onMouseDown={e => { if (e.target === e.currentTarget && !locked) onClose(); }}><div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={`dialog${wide ? " dialog-wide" : ""}`}><button type="button" className="dialog-close icon-button" aria-label="Close dialog" onClick={onClose} disabled={locked}><X size={19}/></button>{children}</div></div>, document.body);
}
