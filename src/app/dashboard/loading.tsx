import { Brand } from "@/components/Brand";
import { LoaderCircle } from "lucide-react";
export default function DashboardLoading() { return <main className="not-found" aria-live="polite" aria-busy="true"><Brand/><div className="dialog-symbol"><LoaderCircle className="spin" size={26}/></div><h2>Preparing your workspace…</h2><p>Loading your properties and service requests.</p></main>; }
