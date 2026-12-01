"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getSession } from "@/lib/auth";
import type {
  Client,
  ContactMethod,
  Conversation,
  DocumentRecord,
  InquiryStatus,
  OrganizationSettings,
  PracticeAreaSlug,
} from "@/lib/types";

async function staffClient() {
  const session = await getSession();
  if (!session || session.portal) throw new Error("Not authorized");
  return { session, supabase: await createServerSupabase() };
}

async function anyClient() {
  const session = await getSession();
  if (!session) throw new Error("Not authorized");
  return { session, supabase: await createServerSupabase() };
}

function ref() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `SA-${new Date().getFullYear()}-${n}`;
}

export async function resolveLoginDestination(): Promise<"/dashboard" | "/portal" | "/login"> {
  const session = await getSession();
  if (!session) return "/login";
  return session.portal ? "/portal" : "/dashboard";
}

export async function signOutAction(): Promise<void> {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  redirect("/");
}

// ------------------------------------------------------------ inquiries

export interface InquiryInput {
  name: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  category: PracticeAreaSlug | "general";
  description: string;
  preferredDate?: string;
  consent: boolean;
  source?: string;
}

export async function persistCreateInquiry(input: InquiryInput): Promise<void> {
  const { session, supabase } = await staffClient();
  const { data } = await supabase
    .from("inquiries")
    .insert({
      organization_id: session.organizationId,
      reference: ref(),
      name: input.name,
      email: input.email,
      phone: input.phone,
      preferred_contact: input.preferredContact,
      category: input.category,
      description: input.description,
      preferred_date: input.preferredDate ?? null,
      consent: input.consent,
      status: "new",
      source: input.source ?? "website",
    })
    .select("id")
    .single();
  if (data) {
    await supabase.from("inquiry_history").insert({
      organization_id: session.organizationId,
      inquiry_id: data.id,
      status: "new",
      changed_by: session.name,
    });
  }
}

export async function persistUpdateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("inquiries")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
  await supabase.from("inquiry_history").insert({
    organization_id: session.organizationId,
    inquiry_id: id,
    status,
    changed_by: session.name,
  });
  await supabase.from("audit_logs").insert({
    organization_id: session.organizationId,
    actor_id: session.userId,
    actor_name: session.name,
    action: "inquiry.status_changed",
    target_type: "inquiry",
    target_id: id,
    metadata: { to: status },
  });
}

export async function persistAssignInquiry(id: string, staffId: string): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("inquiries")
    .update({ assigned_staff_id: staffId, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

export async function persistAddInquiryNote(id: string, body: string): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase.from("inquiry_notes").insert({
    organization_id: session.organizationId,
    inquiry_id: id,
    author_id: session.userId,
    author_name: session.name,
    body,
  });
  await supabase
    .from("inquiries")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

// ------------------------------------------------------------ consultations

export interface ConsultationInput {
  inquiryId?: string;
  clientId?: string;
  clientName: string;
  clientEmail: string;
  practiceArea: PracticeAreaSlug | "general";
  attorneyId: string;
  scheduledAt: string;
  durationMinutes?: number;
  location: string;
  notes?: string;
}

export async function persistCreateConsultation(input: ConsultationInput): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase.from("consultations").insert({
    organization_id: session.organizationId,
    inquiry_id: input.inquiryId ?? null,
    client_id: input.clientId ?? null,
    client_name: input.clientName,
    client_email: input.clientEmail,
    practice_area: input.practiceArea,
    attorney_id: input.attorneyId || null,
    scheduled_at: input.scheduledAt,
    duration_minutes: input.durationMinutes ?? 45,
    status: "scheduled",
    location: input.location,
    notes: input.notes ?? null,
  });
}

export async function persistUpdateConsultationStatus(
  id: string,
  status: string,
): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("consultations")
    .update({ status })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

export async function persistRescheduleConsultation(id: string, scheduledAt: string): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("consultations")
    .update({ scheduled_at: scheduledAt, reminder_sent: false })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

// ------------------------------------------------------------ tasks

export async function persistToggleTask(id: string, completed: boolean): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("follow_up_tasks")
    .update({ completed })
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

export async function persistAddTask(input: {
  title: string;
  dueAt: string;
  priority: string;
  inquiryId?: string;
  assigneeId?: string;
}): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase.from("follow_up_tasks").insert({
    organization_id: session.organizationId,
    inquiry_id: input.inquiryId ?? null,
    title: input.title,
    due_at: input.dueAt,
    assignee_id: input.assigneeId ?? null,
    priority: input.priority,
    completed: false,
  });
}

// ------------------------------------------------------------ conversations

export async function persistAddMessage(
  conversationId: string,
  role: "visitor" | "receptionist" | "staff",
  content: string,
  quickReplies?: string[],
): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase.from("messages").insert({
    organization_id: session.organizationId,
    conversation_id: conversationId,
    role,
    content,
    quick_replies: quickReplies ?? null,
  });
  await supabase
    .from("conversations")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", conversationId)
    .eq("organization_id", session.organizationId);
}

export async function persistUpdateConversation(
  id: string,
  patch: Partial<Pick<Conversation, "status" | "category" | "contactCaptured" | "consent">>,
): Promise<void> {
  const { session, supabase } = await staffClient();
  const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (patch.status !== undefined) row.status = patch.status;
  if (patch.category !== undefined) row.category = patch.category;
  if (patch.contactCaptured !== undefined) row.contact_captured = patch.contactCaptured;
  if (patch.consent !== undefined) row.consent = patch.consent;
  await supabase
    .from("conversations")
    .update(row)
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

// ------------------------------------------------------------ documents

export async function persistAddDocument(doc: Omit<DocumentRecord, "id" | "uploadedAt">): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase.from("documents").insert({
    organization_id: session.organizationId,
    client_id: doc.clientId ?? null,
    inquiry_id: doc.inquiryId ?? null,
    name: doc.name,
    mime_type: doc.mimeType,
    size_bytes: doc.sizeBytes,
    uploaded_by: doc.uploadedBy,
    category: doc.category,
  });
}

export async function persistRemoveDocument(id: string): Promise<void> {
  const { session, supabase } = await staffClient();
  await supabase
    .from("documents")
    .delete()
    .eq("id", id)
    .eq("organization_id", session.organizationId);
}

// ------------------------------------------------------------ clients (staff or self)

export async function persistUpdateClient(
  id: string,
  patch: Partial<Pick<Client, "name" | "email" | "phone" | "preferredContact">>,
): Promise<void> {
  const { session, supabase } = await anyClient();
  if (session.portal && session.clientId !== id) throw new Error("Not authorized");
  const row: Record<string, unknown> = {};
  if (patch.name !== undefined) row.name = patch.name;
  if (patch.email !== undefined) row.email = patch.email;
  if (patch.phone !== undefined) row.phone = patch.phone;
  if (patch.preferredContact !== undefined) row.preferred_contact = patch.preferredContact;
  await supabase.from("clients").update(row).eq("id", id);
}

// ------------------------------------------------------------ settings

export async function persistUpdateSettings(patch: Partial<OrganizationSettings>): Promise<void> {
  const { session, supabase } = await staffClient();
  const row: Record<string, unknown> = { organization_id: session.organizationId };
  if (patch.businessHours !== undefined) row.business_hours = patch.businessHours;
  if (patch.consultationDuration !== undefined) row.consultation_duration = patch.consultationDuration;
  if (patch.reminderHoursBefore !== undefined) row.reminder_hours_before = patch.reminderHoursBefore;
  if (patch.aiEnabled !== undefined) row.ai_enabled = patch.aiEnabled;
  if (patch.aiEscalationEmail !== undefined) row.ai_escalation_email = patch.aiEscalationEmail;
  if (patch.notifications !== undefined) row.notifications = patch.notifications;
  if (patch.leadSources !== undefined) row.lead_sources = patch.leadSources;
  await supabase.from("organization_settings").upsert(row, { onConflict: "organization_id" });
}

// ------------------------------------------------------------ public lead capture

const DEMO_STAFF_EMAIL: Record<string, string> = {
  stf_victoria: "v.sterling@sterlingassociates.example",
  stf_marcus: "m.chen@sterlingassociates.example",
  stf_alana: "a.brooks@sterlingassociates.example",
  stf_priya: "p.nair@sterlingassociates.example",
  stf_daniel: "d.okafor@sterlingassociates.example",
};

export async function bookPublicConsultation(
  input: ConsultationInput & { attorneyEmail?: string },
): Promise<{ ok: boolean; id?: string }> {
  try {
    const admin = createAdminSupabase();
    const { data: org } = await admin
      .from("organizations")
      .select("id")
      .eq("slug", "sterling-associates")
      .maybeSingle();
    if (!org) return { ok: false };

    let attorneyId: string | null = null;
    const email = input.attorneyEmail || DEMO_STAFF_EMAIL[input.attorneyId] || "";
    if (email) {
      const { data: staff } = await admin
        .from("staff_profiles")
        .select("id")
        .eq("organization_id", org.id)
        .eq("email", email)
        .maybeSingle();
      attorneyId = staff?.id ?? null;
    }

    const { data, error } = await admin
      .from("consultations")
      .insert({
        organization_id: org.id,
        inquiry_id: input.inquiryId ?? null,
        client_id: input.clientId ?? null,
        client_name: input.clientName,
        client_email: input.clientEmail,
        practice_area: input.practiceArea,
        attorney_id: attorneyId,
        scheduled_at: input.scheduledAt,
        duration_minutes: input.durationMinutes ?? 45,
        status: "scheduled",
        location: input.location,
        notes: input.notes ?? null,
      })
      .select("id")
      .single();
    if (error || !data) return { ok: false };
    return { ok: true, id: data.id };
  } catch {
    return { ok: false };
  }
}

export async function capturePublicLead(input: InquiryInput): Promise<{ ok: boolean; reference?: string }> {
  const admin = createAdminSupabase();
  const { data: org } = await admin
    .from("organizations")
    .select("id")
    .eq("slug", "sterling-associates")
    .maybeSingle();
  if (!org) return { ok: false };
  const { data } = await admin
    .from("inquiries")
    .insert({
      organization_id: org.id,
      reference: ref(),
      name: input.name,
      email: input.email,
      phone: input.phone,
      preferred_contact: input.preferredContact,
      category: input.category,
      description: input.description,
      preferred_date: input.preferredDate ?? null,
      consent: input.consent,
      status: "new",
      source: input.source ?? "website",
    })
    .select("id,reference")
    .single();
  if (data) {
    await admin.from("inquiry_history").insert({
      organization_id: org.id,
      inquiry_id: data.id,
      status: "new",
      changed_by: "Website",
    });
    return { ok: true, reference: data.reference };
  }
  return { ok: false };
}
