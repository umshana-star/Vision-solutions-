import Link from "next/link";
import { ArrowLeft, ScanLine } from "lucide-react";
import { Brand } from "@/components/Brand";
export default function NotFound() { return <main className="not-found"><Brand/><div className="dialog-symbol"><ScanLine size={28}/></div><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>Outside our field of view.</h1><p>This page may have moved. Let’s get you back to familiar ground.</p><Link href="/" className="button primary"><ArrowLeft size={16}/>Back to home</Link></main>; }
