import { createBrowserClient } from "@supabase/ssr";
import { env } from "../env";

// Browser client (anon key only). Used for auth actions in Client Components.
export function createBrowserSupabase() {
  return createBrowserClient(env.supabaseUrl, env.supabaseAnonKey);
}
