// Verify seed + auth + RLS. Run: node --env-file=.env.local scripts/verify-seed.mjs
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

const admin = createClient(url, service, { auth: { persistSession: false } });

async function count(t, filter) {
  let q = admin.from(t).select("*", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  const { count: c, error } = await q;
  if (error) return `ERR ${error.message}`;
  return c;
}

console.log("service counts:");
for (const t of ["users", "staff_profiles", "clients", "inquiries", "consultations", "documents", "follow_up_tasks", "conversations", "messages"]) {
  console.log(" ", t, await count(t));
}

async function signInAs(email) {
  const c = createClient(url, anon, { auth: { persistSession: false } });
  const { error } = await c.auth.signInWithPassword({ email, password: "Demo123!" });
  if (error) return { error: error.message };
  const { data: inquiries, error: qErr } = await c.from("inquiries").select("reference").order("created_at", { ascending: false });
  const { data: clients } = await c.from("clients").select("id,portal_access");
  return { inquiries: inquiries?.length ?? 0, qErr: qErr?.message, clients: clients?.length ?? 0 };
}

console.log("staff login demo@legalflow.ai:", await signInAs("demo@legalflow.ai"));
console.log("attorney login attorney@legalflow.ai:", await signInAs("attorney@legalflow.ai"));
console.log("portal login jordan.whitfield@example.com:", await signInAs("jordan.whitfield@example.com"));
