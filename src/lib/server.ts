import "server-only";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { and, desc, eq, gt, isNull, ne, or, notExists } from "drizzle-orm";
import { db } from "@/db";
import { accounts, sessions, requests, properties } from "@/db/schema";
import { serviceNames, legacyServiceNames, propertyTypes, statuses, customerTypes, productCategories } from "@/lib/catalog";
import type { Account, RequestInput, PropertyInput, ProductInput } from "@/lib/types";

const derive = promisify(scrypt);
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
export class HttpError extends Error { constructor(public status: number, message: string) { super(message); } }
export function fail(status: number, message: string): never { throw new HttpError(status, message); }
export function errorResponse(error: unknown) {
  if (error instanceof HttpError) return Response.json({ error: error.message }, { status: error.status });
  if (error instanceof SyntaxError) return Response.json({ error: "Please send a valid form." }, { status: 400 });
  console.error("Vision Solutions request error:", error instanceof Error ? error.message : "Unknown error");
  return Response.json({ error: "We couldn’t complete that request. Please try again." }, { status: 500 });
}
export async function body(request: Request): Promise<Record<string, unknown>> {
  if (request.headers.get("sec-fetch-site") === "cross-site") fail(403, "Please submit this form from our website.");
  if (!request.headers.get("content-type")?.includes("application/json")) fail(415, "A JSON form is required.");
  const raw = await request.text();
  if (raw.length > 24000) fail(413, "Your message is too long.");
  const data = JSON.parse(raw);
  if (!data || Array.isArray(data) || typeof data !== "object") fail(400, "Invalid form.");
  return data;
}
export function text(data: Record<string, unknown>, key: string, max: number, min = 0, label = key) {
  const value = typeof data[key] === "string" ? data[key].trim() : "";
  if (value.length < min) fail(400, `Please enter ${label}.`);
  if (value.length > max) fail(400, `${label} must be ${max} characters or fewer.`);
  return value;
}
export function emailValue(data: Record<string, unknown>) {
  const value = text(data, "email", 254, 3, "your email address").toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) fail(400, "Please enter a valid email address.");
  return value;
}
export function phoneValue(data: Record<string, unknown>, optional = false) {
  const value = text(data, "phone", 32);
  if ((!optional || value) && (!/^[+\d\s().-]+$/.test(value) || value.replace(/\D/g, "").length < 7 || value.replace(/\D/g, "").length > 16)) fail(400, "Please enter a valid phone number.");
  return value;
}
export function requestInput(data: Record<string, unknown>): RequestInput {
  const service = text(data, "service", 80);
  const propertyType = text(data, "propertyType", 24);
  const customerCategory = text(data, "customerCategory", 16) || "Home";
  if (!serviceNames.includes(service) && !legacyServiceNames.includes(service)) fail(400, "Choose a service from the list.");
  if (!propertyTypes.some(t => t === propertyType)) fail(400, "Choose a property type.");
  if (!customerTypes.some(t => t === customerCategory)) fail(400, "Choose whether this is for a home, an individual or a business.");
  return { name: text(data, "name", 100, 2, "your full name"), email: emailValue(data), phone: phoneValue(data), service, propertyType, customerCategory, productEnquiry: text(data, "productEnquiry", 160), location: text(data, "location", 200), message: text(data, "message", 3000) };
}
export function workflowInput(data: Record<string, unknown>) {
  const status = text(data, "status", 24) || "New";
  if (!statuses.some(s => s === status)) fail(400, "Select a valid request status.");
  const scheduledDate = status === "Scheduled" ? text(data, "scheduledDate", 10) : null;
  if (status === "Scheduled" && (!scheduledDate || !/^\d{4}-\d{2}-\d{2}$/.test(scheduledDate) || Number.isNaN(Date.parse(scheduledDate)) || new Date(scheduledDate).toISOString().slice(0, 10) !== scheduledDate)) fail(400, "Choose a valid installation or visit date.");
  return { status, scheduledDate };
}
export function propertyInput(data: Record<string, unknown>): PropertyInput {
  const type = text(data, "type", 24);
  if (!propertyTypes.some(t => t === type)) fail(400, "Choose a property type.");
  const cameras = Number(data.cameras);
  if (!Number.isInteger(cameras) || cameras < 0 || cameras > 10000) fail(400, "Enter a camera count between 0 and 10,000.");
  return { name: text(data, "name", 100, 2, "a property name"), type, address: text(data, "address", 200, 3, "the property address"), cameras, notes: text(data, "notes", 2000) };
}
const limits = new Map<string, { count: number; until: number }>();
export function limit(request: Request, scope: string, max: number, minutes = 15) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${scope}:${ip}`; const now = Date.now();
  if (limits.size > 3000) for (const [k, v] of limits) if (v.until < now) limits.delete(k);
  const value = limits.get(key);
  if (!value || value.until <= now) limits.set(key, { count: 1, until: now + minutes * 60000 });
  else if (++value.count > max) fail(429, "Too many attempts. Please try again in a few minutes.");
}
export async function passwordHash(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt, 64) as Buffer;
  return `${salt}:${key.toString("hex")}`;
}
export async function verifyPassword(password: string, saved: string | null) {
  if (!saved) return false;
  const [salt, value] = saved.split(":");
  const actual = await derive(password, salt, 64) as Buffer;
  const expected = Buffer.from(value, "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
export function safeAccount(account: typeof accounts.$inferSelect): Account {
  const { id, name, email, phone, role, isDemo } = account; return { id, name, email, phone, role, isDemo };
}
export const safeRequest = (r: typeof requests.$inferSelect) => ({ id: r.id, reference: r.reference, name: r.name, email: r.email, phone: r.phone, service: r.service, propertyType: r.propertyType, customerCategory: r.customerCategory, productEnquiry: r.productEnquiry, location: r.location, message: r.message, status: r.status, scheduledDate: r.scheduledDate, createdAt: r.createdAt, updatedAt: r.updatedAt });
export const safeProperty = (p: typeof properties.$inferSelect) => ({ id: p.id, name: p.name, type: p.type, address: p.address, cameras: p.cameras, notes: p.notes, createdAt: p.createdAt });
export async function currentAccount(): Promise<Account | null> {
  const token = (await cookies()).get("vs_session")?.value;
  if (!token || token.length !== 64) return null;
  const [row] = await db.select({ account: accounts }).from(sessions).innerJoin(accounts, eq(accounts.id, sessions.accountId)).where(and(eq(sessions.tokenHash, digest(token)), gt(sessions.expiresAt, new Date()))).limit(1);
  return row ? safeAccount(row.account) : null;
}
export async function requiredAccount() { const account = await currentAccount(); if (!account) fail(401, "Please sign in to continue."); return account; }
async function cookieOptions(days: number) { const h = await headers(); return { httpOnly: true, secure: h.get("x-forwarded-proto")?.split(",")[0] === "https" || process.env.COOKIE_SECURE === "true", sameSite: "lax" as const, path: "/", maxAge: days * 86400 }; }
export async function startSession(account: Account) {
  const jar = await cookies(); const token = randomBytes(32).toString("hex");
  const old = jar.get("vs_session")?.value;
  if (old) await db.delete(sessions).where(eq(sessions.tokenHash, digest(old)));
  await db.insert(sessions).values({ tokenHash: digest(token), accountId: account.id, expiresAt: new Date(Date.now() + 14 * 86400000) });
  jar.set("vs_session", token, await cookieOptions(14));
  const guest = jar.get("vs_guest")?.value;
  if (guest && !account.isDemo) { await db.update(requests).set({ accountId: account.id, guestHash: null }).where(and(eq(requests.guestHash, digest(guest)), isNull(requests.accountId))); jar.delete("vs_guest"); }
}
export async function guestHash() {
  const jar = await cookies(); const token = jar.get("vs_guest")?.value || randomBytes(32).toString("hex");
  jar.set("vs_guest", token, await cookieOptions(30)); return digest(token);
}
export async function changePassword(account: Account, current: string, next: string) {
  const [row] = await db.select().from(accounts).where(eq(accounts.id, account.id)).limit(1);
  if (!row?.passwordHash) fail(400, "This account does not have a password to change.");
  if (!await verifyPassword(current, row.passwordHash)) fail(401, "Your current password is incorrect.");
  await db.update(accounts).set({ passwordHash: await passwordHash(next) }).where(eq(accounts.id, account.id));
  // Keep the current session signed in and sign out every other device.
  const token = (await cookies()).get("vs_session")?.value;
  await db.delete(sessions).where(token ? and(eq(sessions.accountId, account.id), ne(sessions.tokenHash, digest(token))) : eq(sessions.accountId, account.id));
}
export async function endSession() { const jar = await cookies(); const token = jar.get("vs_session")?.value; if (token) await db.delete(sessions).where(eq(sessions.tokenHash, digest(token))); jar.delete("vs_session"); }
export const reference = () => `VS-${randomBytes(4).toString("hex").toUpperCase()}`;
export function validId(id: string) { if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)) fail(404, "Record not found."); return id; }
export const requestScope = (account: Account) => account.role === "owner" && !account.isDemo ? or(isNull(requests.accountId), notExists(db.select({ id: accounts.id }).from(accounts).where(and(eq(accounts.id, requests.accountId), eq(accounts.isDemo, true))))) : eq(requests.accountId, account.id);
export async function getRequests(account: Account) { return (await db.select().from(requests).where(requestScope(account)).orderBy(desc(requests.createdAt))).map(safeRequest); }
export async function getProperties(account: Account) { return (await db.select().from(properties).where(eq(properties.accountId, account.id)).orderBy(desc(properties.createdAt))).map(safeProperty); }

export function productInput(data: Record<string, unknown>): ProductInput {
  const category = text(data, "category", 40);
  if (!productCategories.some(c => c.slug === category)) fail(400, "Choose a product category.");
  const imageUrl = text(data, "imageUrl", 500);
  if (imageUrl && !/^(\/images\/[\w./-]+\.(webp|jpe?g|png)|https:\/\/[^\s]+)$/i.test(imageUrl)) fail(400, "Use an https:// image link, or leave the image blank to use the category photo.");
  const raw = data.price; let priceCents: number | null = null;
  if (raw !== null && raw !== undefined && String(raw).trim() !== "") {
    const price = Number(raw);
    if (!Number.isFinite(price) || price < 0 || price > 10000000) fail(400, "Enter a valid price in rand, or leave it blank for \"Price on request\".");
    priceCents = Math.round(price * 100);
  }
  return { name: text(data, "name", 120, 2, "a product name"), category, description: text(data, "description", 1200), priceCents, imageUrl, featured: data.featured === true, published: data.published !== false };
}
export async function requireOwner() {
  const account = await requiredAccount();
  if (account.role !== "owner" || account.isDemo) fail(403, "Only the business owner can manage products.");
  return account;
}
