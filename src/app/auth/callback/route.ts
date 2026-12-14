import { NextResponse, type NextRequest } from "next/server";

import { safeInternalPath } from "@/lib/auth/safe-redirect";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const callbackError = request.nextUrl.searchParams.get("error");
  const destination = safeInternalPath(request.nextUrl.searchParams.get("next"));

  if (!code || callbackError) {
    return NextResponse.redirect(new URL("/login?oauth=error", request.url));
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) return NextResponse.redirect(new URL("/login?oauth=error", request.url));
  return NextResponse.redirect(new URL(destination, request.url));
}
