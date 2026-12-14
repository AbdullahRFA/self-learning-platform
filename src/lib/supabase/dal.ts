import { createSupabaseServerClient } from "./server";

export class UnauthenticatedError extends Error {
  constructor() {
    super("Authentication is required for this operation.");
    this.name = "UnauthenticatedError";
  }
}

/** Validates the signed JWT and returns its user identity for server-only callers. */
export async function requireAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const subject = claims?.sub;

  if (error || typeof subject !== "string") {
    throw new UnauthenticatedError();
  }

  return { id: subject, claims };
}
