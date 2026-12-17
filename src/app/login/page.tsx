import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentAccount } from "@/lib/server";
import AuthScreen from "@/components/AuthScreen";
export const metadata: Metadata = { title: "Client Portal", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { if (await currentAccount()) redirect("/dashboard"); const params = await searchParams; return <AuthScreen register={params.mode === "register"} enquiry={params.enquiry === "1"}/>; }
