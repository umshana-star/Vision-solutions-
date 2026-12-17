import { db } from "@/db";
import { requests } from "@/db/schema";
import { body, currentAccount, errorResponse, getRequests, guestHash, limit, reference, requestInput, requiredAccount, safeRequest, workflowInput } from "@/lib/server";

export async function GET() { try { return Response.json({ requests: await getRequests(await requiredAccount()) }); } catch (e) { return errorResponse(e); } }
export async function POST(request: Request) {
  try {
    limit(request, "new-request", 40);
    const data = await body(request); const input = requestInput(data); const account = await currentAccount();
    const workflow = account && (account.role === "owner" || account.isDemo) ? workflowInput(data) : { status: "New", scheduledDate: null };
    const [row] = await db.insert(requests).values({ ...input, ...workflow, accountId: account?.id || null, guestHash: account ? null : await guestHash(), reference: reference() }).returning();
    return Response.json({ request: safeRequest(row) }, { status: 201 });
  } catch (e) { return errorResponse(e); }
}
