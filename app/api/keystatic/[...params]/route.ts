import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

export const dynamic = "force-dynamic";
function available() {
  return process.env.VERCEL !== "1" || Boolean(process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET && process.env.KEYSTATIC_SECRET);
}
async function handle(request: Request) {
  if (!available()) return new Response("Editorial admin is not configured.", { status: 503 });
  const handlers = makeRouteHandler({ config });
  return request.method === "POST" ? handlers.POST(request) : handlers.GET(request);
}
export const GET = handle;
export const POST = handle;
