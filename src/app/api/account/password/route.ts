import { body, changePassword, errorResponse, fail, limit, requiredAccount } from "@/lib/server";

export async function POST(request: Request) {
  try {
    const account = await requiredAccount();
    limit(request, "password-change", 10, 15);
    const data = await body(request);
    const current = typeof data.currentPassword === "string" ? data.currentPassword : "";
    const next = typeof data.newPassword === "string" ? data.newPassword : "";
    if (!current || current.length > 256) fail(400, "Enter your current password.");
    if (next.length < 8 || next.length > 256) fail(400, "Your new password must be at least 8 characters.");
    if (current === next) fail(400, "Choose a password different from your current one.");
    await changePassword(account, current, next);
    return Response.json({ ok: true });
  } catch (e) { return errorResponse(e); }
}
