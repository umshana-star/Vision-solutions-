import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { requests } from "@/db/schema";
import { body, errorResponse, fail, requestInput, requestScope, requiredAccount, safeRequest, validId, workflowInput } from "@/lib/server";
type Context = { params: Promise<{ id: string }> };
export async function GET(_: Request, { params }: Context) {
  try { const account = await requiredAccount(); const [row] = await db.select().from(requests).where(and(eq(requests.id, validId((await params).id)), requestScope(account))).limit(1); if (!row) fail(404, "Request not found."); return Response.json({ request: safeRequest(row) }); } catch (e) { return errorResponse(e); }
}
export async function PATCH(request: Request, { params }: Context) {
  try {
    const account = await requiredAccount(); const data = await body(request);
    const workflow = (account.role === "owner" || account.isDemo) && data.status !== undefined ? workflowInput(data) : {};
    const [row] = await db.update(requests).set({ ...requestInput(data), ...workflow, updatedAt: new Date().toISOString() }).where(and(eq(requests.id, validId((await params).id)), requestScope(account))).returning();
    if (!row) fail(404, "Request not found."); return Response.json({ request: safeRequest(row) });
  } catch (e) { return errorResponse(e); }
}
export async function DELETE(request: Request, { params }: Context) {
  try { if (request.headers.get("sec-fetch-site") === "cross-site") fail(403, "Not permitted."); const account = await requiredAccount(); const [row] = await db.delete(requests).where(and(eq(requests.id, validId((await params).id)), requestScope(account))).returning({ id: requests.id }); if (!row) fail(404, "Request not found."); return Response.json({ ok: true }); } catch (e) { return errorResponse(e); }
}
