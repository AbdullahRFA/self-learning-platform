import { createClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

function getPublicSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error("Supabase public environment variables are required.");
  }

  return { url, publishableKey };
}

/** Sessionless client for browser uploads that use a server-issued signed URL. */
export function createSupabaseBrowserClient() {
  const { url, publishableKey } = getPublicSupabaseConfig();

  return createClient<Database>(url, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
