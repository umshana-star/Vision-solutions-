export async function api<T>(path: string, method = "GET", data?: unknown): Promise<T> {
  let response: Response;
  try { response = await fetch(path, { method, credentials: "same-origin", headers: data !== undefined ? { "Content-Type": "application/json" } : undefined, body: data !== undefined ? JSON.stringify(data) : undefined, cache: "no-store" }); }
  catch { throw new Error("Unable to connect. Check your connection and try again."); }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
  return result as T;
}
export const errorMessage = (e: unknown) => e instanceof Error ? e.message : "Something went wrong. Please try again.";
export function dateLabel(value: string, long = false) { const date = new Date(value.length === 10 ? value + "T12:00:00" : value); return date.toLocaleDateString("en-ZA", { day: "numeric", month: long ? "long" : "short", year: "numeric" }); }
export const initials = (name: string) => name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0]).join("").toUpperCase();
