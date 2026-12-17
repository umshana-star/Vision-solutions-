import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { currentAccount } from "@/lib/server";

// This check runs before the dashboard's loading screen is streamed, so visitors who are not
// signed in receive a real HTTP redirect to the sign-in page. The page repeats the check.
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  if (!(await currentAccount())) redirect("/login");
  return children;
}
