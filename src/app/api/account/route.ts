import { eq } from "drizzle-orm";
import { db } from "@/db";
import { accounts } from "@/db/schema";
import { body, errorResponse, phoneValue, requiredAccount, safeAccount, text } from "@/lib/server";
export async function PATCH(request: Request) {
  try { const account = await requiredAccount(); const data = await body(request); const [row] = await db.update(accounts).set({ name: text(data, "name", 100, 2, "your full name"), phone: phoneValue(data, true) }).where(eq(accounts.id, account.id)).returning(); return Response.json({ account: safeAccount(row) }); } catch (e) { return errorResponse(e); }
}
