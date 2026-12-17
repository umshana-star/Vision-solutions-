import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { body, errorResponse, fail, productInput, requireOwner, validId } from "@/lib/server";
type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireOwner(); const input = productInput(await body(request));
    const [row] = await db.update(products).set({ ...input, updatedAt: new Date().toISOString() }).where(eq(products.id, validId((await params).id))).returning();
    if (!row) fail(404, "Product not found."); return Response.json({ product: row });
  } catch (e) { return errorResponse(e); }
}
export async function DELETE(request: Request, { params }: Context) {
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site") fail(403, "Not permitted.");
    await requireOwner(); const [row] = await db.delete(products).where(eq(products.id, validId((await params).id))).returning({ id: products.id });
    if (!row) fail(404, "Product not found."); return Response.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
