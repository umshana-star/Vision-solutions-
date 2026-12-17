import { eq } from "drizzle-orm";
import { db } from "@/db";
import { accounts } from "@/db/schema";
import { body, currentAccount, emailValue, endSession, errorResponse, fail, limit, passwordHash, safeAccount, startSession, text, verifyPassword } from "@/lib/server";
import { makeDemo } from "@/lib/demo";
import { business } from "@/lib/catalog";

export async function GET() { try { return Response.json({ account: await currentAccount() }, { headers: { "Cache-Control": "no-store" } }); } catch (e) { return errorResponse(e); } }
export async function POST(request: Request) {
  try {
    const data = await body(request);
    if (data.action === "logout") { await endSession(); return Response.json({ ok: true }); }
    limit(request, "authentication", 45);
    if (data.action === "demo") {
      limit(request, "demo", 20);
      const existing = await currentAccount();
      if (existing) return Response.json({ account: existing });
      const account = await makeDemo(); await startSession(account); return Response.json({ account });
    }
    if (data.action !== "login" && data.action !== "register") fail(400, "Choose a sign-in method.");
    const email = emailValue(data);
    const password = typeof data.password === "string" ? data.password : "";
    if (!password || password.length > 256) fail(400, "Enter a valid password.");
    const ownerEmail = (process.env.VISION_OWNER_EMAIL || business.email).toLowerCase();
    const [existing] = await db.select().from(accounts).where(eq(accounts.email, email)).limit(1);
    if (data.action === "register") {
      if (password.length < 8) fail(400, "Use a password with at least 8 characters.");
      if (existing || email === ownerEmail || email.endsWith("@example.test")) fail(409, "This email is unavailable. Try signing in or use another email.");
      const name = text(data, "name", 100, 2, "your full name");
      const [row] = await db.insert(accounts).values({ name, email, passwordHash: await passwordHash(password) }).onConflictDoNothing().returning();
      if (!row) fail(409, "An account with this email already exists. Please sign in.");
      const account = safeAccount(row); await startSession(account); return Response.json({ account }, { status: 201 });
    }
    if (!existing && email === ownerEmail && process.env.VISION_OWNER_PASSWORD && process.env.VISION_OWNER_PASSWORD.length >= 12 && password === process.env.VISION_OWNER_PASSWORD) {
      const [row] = await db.insert(accounts).values({ name: business.owner, email, phone: business.phone, passwordHash: await passwordHash(password), role: "owner" }).returning();
      const account = safeAccount(row); await startSession(account); return Response.json({ account });
    }
    if (!existing || !await verifyPassword(password, existing.passwordHash)) fail(401, "The email or password is incorrect.");
    const account = safeAccount(existing); await startSession(account); return Response.json({ account });
  } catch (e) { return errorResponse(e); }
}
