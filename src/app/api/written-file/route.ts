import { NextResponse } from "next/server";

import { getWrittenFileUrl } from "@/features/written/actions";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const result = await getWrittenFileUrl(path);
  if ("error" in result)
    return NextResponse.json({ error: result.error }, { status: 404 });
  return NextResponse.redirect(result.url, { status: 302 });
}
