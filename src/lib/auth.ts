import { redirect } from "next/navigation";
import { createServerSupabase } from "./supabase/server";
import type { Role, Session } from "./types";

// Resolve the current Supabase session into a domain Session (staff or portal).
export async function getSession(): Promise<Session | null> {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("users")
    .select("id, organization_id, name, role, is_portal_user")
    .eq("id", user.id)
    .maybeSingle();

  if (profile && !profile.is_portal_user) {
    return {
      userId: profile.id,
      organizationId: profile.organization_id,
      role: profile.role as Role,
      name: profile.name,
      portal: false,
    };
  }

  const { data: client } = await supabase
    .from("clients")
    .select("id, organization_id, name")
    .eq("user_id", user.id)
    .maybeSingle();

  if (client) {
    return {
      userId: user.id,
      organizationId: client.organization_id,
      role: "receptionist",
      name: client.name,
      portal: true,
      clientId: client.id,
    };
  }

  return null;
}

export async function requireStaff(): Promise<Session> {
  const session = await getSession();
  if (!session || session.portal) redirect("/login");
  return session;
}

export async function requireClient(): Promise<Session & { clientId: string }> {
  const session = await getSession();
  if (!session || !session.portal || !session.clientId) redirect("/login");
  return session as Session & { clientId: string };
}
