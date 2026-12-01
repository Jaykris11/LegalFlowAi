import { createClient } from "@supabase/supabase-js";
import { env } from "../env";

// SERVER-ONLY. The service-role key bypasses RLS. Never import this module
// from a Client Component. Used for seeding and trusted server operations.
export function createAdminSupabase() {
  return createClient(env.supabaseUrl, env.serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
