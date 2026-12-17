import "server-only";
import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { meta, products } from "@/db/schema";
import { seedProducts } from "@/lib/product-seed";

let seeding: Promise<void> | null = null;
// Seeds the starter catalogue exactly once. A marker row prevents it returning after the owner deletes products.
function ensureSeed() {
  seeding ??= db.transaction(async tx => {
    const claimed = await tx.insert(meta).values({ key: "products_seeded", value: new Date().toISOString() }).onConflictDoNothing().returning({ key: meta.key });
    if (claimed.length) await tx.insert(products).values(seedProducts.map((p, i) => ({ name: p.name, category: p.category, description: p.description, imageUrl: p.imageUrl ?? "", featured: !!p.featured, sortOrder: i })));
  }).catch(error => { seeding = null; throw error; });
  return seeding;
}
const ordering = [asc(products.sortOrder), desc(products.createdAt)] as const;
export const getPublishedProducts = cache(async () => {
  try { await ensureSeed(); return await db.select().from(products).where(eq(products.published, true)).orderBy(...ordering); }
  catch (error) { console.error("Unable to load products:", error instanceof Error ? error.message : "Unknown error"); return []; }
});
export async function getAllProducts() { await ensureSeed(); return db.select().from(products).orderBy(...ordering); }
