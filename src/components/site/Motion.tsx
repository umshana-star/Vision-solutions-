"use client";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;
export const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } };
export const child: Variants = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } } };
const viewport = { once: true, margin: "-60px" } as const;

export function Reveal({ children, className, delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={viewport} transition={{ duration: 0.7, ease, delay }}>{children}</motion.div>;
}
export function Stagger({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <motion.div className={className} style={style} variants={container} initial="hidden" whileInView="show" viewport={viewport}>{children}</motion.div>;
}
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={child}>{children}</motion.div>;
}

const MotionLink = motion.create(Link);
type BtnProps = { variant?: "primary" | "ghost" | "whatsapp"; size?: "md" | "lg"; href?: string; external?: boolean; onClick?: () => void; children: ReactNode; className?: string; ariaLabel?: string };
export function Btn({ variant = "primary", size = "md", href, external, onClick, children, className, ariaLabel }: BtnProps) {
  const cls = `vs-btn vs-btn-${variant} vs-btn-${size}${className ? " " + className : ""}`;
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 }, transition: { type: "spring", stiffness: 420, damping: 26 } } as const;
  if (href) {
    if (external || /^(tel:|mailto:|https?:)/.test(href)) return <motion.a className={cls} href={href} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})} {...motionProps}>{children}</motion.a>;
    return <MotionLink className={cls} href={href} aria-label={ariaLabel} {...motionProps}>{children}</MotionLink>;
  }
  return <motion.button type="button" className={cls} onClick={onClick} aria-label={ariaLabel} {...motionProps}>{children}</motion.button>;
}
