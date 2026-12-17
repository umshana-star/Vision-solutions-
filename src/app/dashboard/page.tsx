import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Dashboard from "@/components/Dashboard";
import { currentAccount, getProperties, getRequests } from "@/lib/server";
import { getAllProducts } from "@/lib/products";
import type { PortalView } from "@/lib/types";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My Workspace", robots: { index: false, follow: false } };
export default async function DashboardPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const account = await currentAccount(); if (!account) redirect("/login");
  const isOwner = account.role === "owner" && !account.isDemo;
  const [requests, properties, products, params] = await Promise.all([getRequests(account), getProperties(account), isOwner ? getAllProducts() : Promise.resolve([]), searchParams]);
  const view = typeof params.view === "string" && ["overview", "requests", "properties", "account", ...(isOwner ? ["products"] : [])].includes(params.view) ? params.view as PortalView : "overview";
  return <Dashboard initialAccount={account} initialRequests={requests} initialProperties={properties} initialProducts={products} initialView={view}/>;
}
