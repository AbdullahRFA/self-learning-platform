import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

import { safeInternalPath } from "@/lib/auth/safe-redirect";
import { requireAuthenticatedUser } from "@/lib/supabase/dal";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const requestedType = request.nextUrl.searchParams.get("type");
  const type: EmailOtpType | null = requestedType === "email" || requestedType === "recovery" ? requestedType : null;

  if (!tokenHash || !type) return NextResponse.redirect(new URL("/login?confirmation=invalid", request.url));

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
  if (error) return NextResponse.redirect(new URL("/login?confirmation=invalid", request.url));

  await requireAuthenticatedUser();
  const destination = type === "recovery"
    ? "/reset-password"
    : safeInternalPath(request.nextUrl.searchParams.get("next"));
  return NextResponse.redirect(new URL(destination, request.url));
}
