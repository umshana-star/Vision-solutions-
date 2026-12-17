import { min } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { body, errorResponse, productInput, requireOwner } from "@/lib/server";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";
export async function GET() { try { await requireOwner(); return Response.json({ products: await getAllProducts() }); } catch (e) { return errorResponse(e); } }
export async function POST(request: Request) {
  try {
    await requireOwner(); const input = productInput(await body(request));
    const [first] = await db.select({ value: min(products.sortOrder) }).from(products);
    const [row] = await db.insert(products).values({ ...input, sortOrder: (first?.value ?? 0) - 1 }).returning();
    return Response.json({ product: row }, { status: 201 });
  } catch (e) { return errorResponse(e); }
}
