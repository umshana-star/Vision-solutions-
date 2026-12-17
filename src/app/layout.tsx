import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Vision Solutions | See More. Feel Safer. Stay Connected.", template: "%s | Vision Solutions" },
  description: "Professional CCTV, security camera sales, internet installation and networking solutions for homes and businesses.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-ZA"><head><link rel="preload" href="/fonts/manrope-variable.ttf" as="font" type="font/ttf" crossOrigin="anonymous"/></head><body>{children}</body></html>;
}
