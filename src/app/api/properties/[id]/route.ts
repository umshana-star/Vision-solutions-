import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { properties } from "@/db/schema";
import { body, errorResponse, fail, propertyInput, requiredAccount, safeProperty, validId } from "@/lib/server";
type Context = { params: Promise<{ id: string }> };
export async function GET(_: Request, { params }: Context) {
  try { const account = await requiredAccount(); const [row] = await db.select().from(properties).where(and(eq(properties.id, validId((await params).id)), eq(properties.accountId, account.id))).limit(1); if (!row) fail(404, "Property not found."); return Response.json({ property: safeProperty(row) }); } catch (e) { return errorResponse(e); }
}
export async function PATCH(request: Request, { params }: Context) {
  try { const account = await requiredAccount(); const input = propertyInput(await body(request)); const [row] = await db.update(properties).set(input).where(and(eq(properties.id, validId((await params).id)), eq(properties.accountId, account.id))).returning(); if (!row) fail(404, "Property not found."); return Response.json({ property: safeProperty(row) }); } catch (e) { return errorResponse(e); }
}
export async function DELETE(request: Request, { params }: Context) {
  try { if (request.headers.get("sec-fetch-site") === "cross-site") fail(403, "Not permitted."); const account = await requiredAccount(); const [row] = await db.delete(properties).where(and(eq(properties.id, validId((await params).id)), eq(properties.accountId, account.id))).returning({ id: properties.id }); if (!row) fail(404, "Property not found."); return Response.json({ ok: true }); } catch (e) { return errorResponse(e); }
}
