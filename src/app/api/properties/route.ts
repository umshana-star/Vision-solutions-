import { db } from "@/db";
import { properties } from "@/db/schema";
import { body, errorResponse, getProperties, propertyInput, requiredAccount, safeProperty } from "@/lib/server";
export async function GET() { try { return Response.json({ properties: await getProperties(await requiredAccount()) }); } catch (e) { return errorResponse(e); } }
export async function POST(request: Request) {
  try { const account = await requiredAccount(); const [row] = await db.insert(properties).values({ ...propertyInput(await body(request)), accountId: account.id }).returning(); return Response.json({ property: safeProperty(row) }, { status: 201 }); } catch (e) { return errorResponse(e); }
}
