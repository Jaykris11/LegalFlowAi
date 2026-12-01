/* eslint-disable @typescript-eslint/no-explicit-any */
import { createServerSupabase } from "../supabase/server";
import { createAdminSupabase } from "../supabase/admin";
import { organizationSettings as seedSettings } from "../data/seed";
import type {
  AuditLog,
  Client,
  Consultation,
  Conversation,
  DocumentRecord,
  FirmState,
  FollowUpTask,
  Inquiry,
  InquiryStatus,
  InternalNote,
  LeadSource,
  Message,
  PracticeAreaSlug,
} from "../types";

function groupBy<T>(items: T[], key: (t: T) => string): Record<string, T[]> {
  const out: Record<string, T[]> = {};
  for (const item of items) {
    const k = key(item);
    (out[k] ??= []).push(item);
  }
  return out;
}

function mapClient(r: any): Client {
  return {
    id: r.id,
    organizationId: r.organization_id,
    name: r.name,
    email: r.email ?? "",
    phone: r.phone ?? "",
    preferredContact: r.preferred_contact ?? "email",
    portalAccess: !!r.portal_access,
    createdAt: r.created_at,
    notes: r.notes ?? undefined,
  };
}

function mapConsultation(r: any): Consultation {
  return {
    id: r.id,
    organizationId: r.organization_id,
    inquiryId: r.inquiry_id ?? undefined,
    clientId: r.client_id ?? undefined,
    clientName: r.client_name ?? "",
    clientEmail: r.client_email ?? "",
    practiceArea: (r.practice_area ?? "general") as PracticeAreaSlug | "general",
    attorneyId: r.attorney_id ?? "",
    scheduledAt: r.scheduled_at,
    durationMinutes: r.duration_minutes ?? 45,
    status: r.status,
    location: r.location ?? "",
    notes: r.notes ?? undefined,
    reminderSent: !!r.reminder_sent,
    createdAt: r.created_at,
  };
}

function mapTask(r: any): FollowUpTask {
  return {
    id: r.id,
    organizationId: r.organization_id,
    inquiryId: r.inquiry_id ?? undefined,
    clientId: r.client_id ?? undefined,
    title: r.title,
    dueAt: r.due_at ?? r.created_at,
    assigneeId: r.assignee_id ?? undefined,
    completed: !!r.completed,
    priority: r.priority ?? "medium",
    createdAt: r.created_at,
  };
}

function mapDocument(r: any): DocumentRecord {
  return {
    id: r.id,
    organizationId: r.organization_id,
    clientId: r.client_id ?? undefined,
    inquiryId: r.inquiry_id ?? undefined,
    name: r.name,
    mimeType: r.mime_type ?? "application/octet-stream",
    sizeBytes: Number(r.size_bytes ?? 0),
    uploadedBy: r.uploaded_by ?? "",
    uploadedAt: r.created_at,
    category: r.category ?? "Document",
  };
}

function mapAudit(r: any): AuditLog {
  return {
    id: r.id,
    organizationId: r.organization_id,
    actorId: r.actor_id ?? "",
    actorName: r.actor_name ?? "System",
    action: r.action,
    targetType: r.target_type,
    targetId: r.target_id ?? "",
    createdAt: r.created_at,
    metadata: r.metadata ?? undefined,
  };
}

// ------------------------------------------------------------
// Staff: full firm dataset, scoped by RLS (current_org_id()).
// ------------------------------------------------------------
export async function loadStaffState(): Promise<FirmState> {
  const supabase = await createServerSupabase();

  const [
    inquiriesRes,
    notesRes,
    historyRes,
    clientsRes,
    consultationsRes,
    tasksRes,
    conversationsRes,
    messagesRes,
    documentsRes,
    auditRes,
  ] = await Promise.all([
    supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
    supabase.from("inquiry_notes").select("*"),
    supabase.from("inquiry_history").select("*").order("changed_at", { ascending: true }),
    supabase.from("clients").select("*").order("created_at", { ascending: false }),
    supabase.from("consultations").select("*").order("scheduled_at", { ascending: true }),
    supabase.from("follow_up_tasks").select("*").order("due_at", { ascending: true }),
    supabase.from("conversations").select("*").order("created_at", { ascending: false }),
    supabase.from("messages").select("*").order("created_at", { ascending: true }),
    supabase.from("documents").select("*").order("created_at", { ascending: false }),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(200),
  ]);

  const notes: InternalNote[] = (notesRes.data ?? []).map((r: any) => ({
    id: r.id,
    inquiryId: r.inquiry_id,
    authorId: r.author_id ?? "",
    authorName: r.author_name ?? "System",
    body: r.body,
    createdAt: r.created_at,
  }));
  const messages: Message[] = (messagesRes.data ?? []).map((r: any) => ({
    id: r.id,
    conversationId: r.conversation_id,
    role: r.role,
    content: r.content,
    createdAt: r.created_at,
    quickReplies: r.quick_replies ?? undefined,
  }));

  const notesByInquiry = groupBy(notes, (n) => n.inquiryId);
  // history has no inquiryId in the domain type; group by raw row instead.
  const historyByInquiryRaw = groupBy(
    (historyRes.data ?? []) as any[],
    (h) => h.inquiry_id,
  );
  const messagesByConversation = groupBy(messages, (m) => m.conversationId);

  const inquiries: Inquiry[] = (inquiriesRes.data ?? []).map((r: any) => ({
    id: r.id,
    organizationId: r.organization_id,
    reference: r.reference,
    name: r.name,
    email: r.email ?? "",
    phone: r.phone ?? "",
    preferredContact: r.preferred_contact ?? "email",
    category: (r.category ?? "general") as PracticeAreaSlug | "general",
    description: r.description ?? "",
    preferredDate: r.preferred_date ?? undefined,
    consent: !!r.consent,
    status: r.status as InquiryStatus,
    assignedStaffId: r.assigned_staff_id ?? undefined,
    source: (r.source ?? "website") as LeadSource,
    clientId: r.client_id ?? undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    notes: notesByInquiry[r.id] ?? [],
    history: (historyByInquiryRaw[r.id] ?? []).map((h: any) => ({
      id: h.id,
      status: h.status as InquiryStatus,
      changedBy: h.changed_by ?? "System",
      changedAt: h.changed_at,
    })),
  }));

  const clients = (clientsRes.data ?? []).map(mapClient);
  const consultations = (consultationsRes.data ?? []).map(mapConsultation);
  const tasks = (tasksRes.data ?? []).map(mapTask);
  const documents = (documentsRes.data ?? []).map(mapDocument);
  const auditLogs = (auditRes.data ?? []).map(mapAudit);

  const conversations: Conversation[] = (conversationsRes.data ?? []).map((r: any) => ({
    id: r.id,
    organizationId: r.organization_id,
    visitorId: r.visitor_id ?? "",
    channel: r.channel === "phone" ? "phone" : "web",
    category: (r.category ?? undefined) as PracticeAreaSlug | "general" | undefined,
    status: r.status,
    consent: !!r.consent,
    contactCaptured: !!r.contact_captured,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    messages: messagesByConversation[r.id] ?? [],
  }));

  return {
    inquiries,
    clients,
    consultations,
    tasks,
    conversations,
    documents,
    settings: seedSettings,
    auditLogs,
  };
}

// ------------------------------------------------------------
// Portal: only the signed-in client's own records.
// Uses the admin client (server-only) filtered strictly by clientId,
// because the RLS schema exposes client/consultation/document self-reads
// but not inquiry self-reads.
// ------------------------------------------------------------
export async function loadPortalState(clientId: string): Promise<FirmState> {
  const admin = createAdminSupabase();

  const [clientRes, inquiriesRes, consultationsRes, documentsRes] = await Promise.all([
    admin.from("clients").select("*").eq("id", clientId).maybeSingle(),
    admin.from("inquiries").select("*").eq("client_id", clientId).order("created_at", { ascending: false }),
    admin.from("consultations").select("*").eq("client_id", clientId).order("scheduled_at", { ascending: true }),
    admin.from("documents").select("*").eq("client_id", clientId).order("created_at", { ascending: false }),
  ]);

  const clients = clientRes.data ? [mapClient(clientRes.data)] : [];
  const consultations = (consultationsRes.data ?? []).map(mapConsultation);
  const documents = (documentsRes.data ?? []).map(mapDocument);
  const inquiries: Inquiry[] = (inquiriesRes.data ?? []).map((r: any) => ({
    id: r.id,
    organizationId: r.organization_id,
    reference: r.reference,
    name: r.name,
    email: r.email ?? "",
    phone: r.phone ?? "",
    preferredContact: r.preferred_contact ?? "email",
    category: (r.category ?? "general") as PracticeAreaSlug | "general",
    description: r.description ?? "",
    preferredDate: r.preferred_date ?? undefined,
    consent: !!r.consent,
    status: r.status as InquiryStatus,
    assignedStaffId: r.assigned_staff_id ?? undefined,
    source: (r.source ?? "website") as LeadSource,
    clientId: r.client_id ?? undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    notes: [],
    history: [],
  }));

  return {
    inquiries,
    clients,
    consultations,
    tasks: [],
    conversations: [],
    documents,
    settings: seedSettings,
    auditLogs: [],
  };
}
