// ============================================================
// LegalFlow AI — Domain Types
// ============================================================

export type Role = "owner" | "administrator" | "attorney" | "paralegal" | "receptionist";

export type InquiryStatus =
  | "new"
  | "awaiting_review"
  | "contacted"
  | "consultation_scheduled"
  | "converted"
  | "closed";

export type ContactMethod = "email" | "phone";

export type PracticeAreaSlug =
  | "divorce-separation"
  | "child-custody"
  | "child-support"
  | "spousal-support"
  | "property-division"
  | "parenting-arrangements"
  | "domestic-violence";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface StaffProfile {
  id: string;
  organizationId: string;
  userId: string;
  name: string;
  role: Role;
  title: string;
  email: string;
  phone: string;
  avatarColor: string;
  bio?: string;
  barNumber?: string;
  practiceAreaSlugs?: PracticeAreaSlug[];
  active: boolean;
}

export interface User {
  id: string;
  organizationId: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string; // demo only — never real
}

export interface Client {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  portalAccess: boolean;
  createdAt: string;
  notes?: string;
}

export interface InternalNote {
  id: string;
  inquiryId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  organizationId: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  category: PracticeAreaSlug | "general";
  description: string;
  preferredDate?: string;
  consent: boolean;
  status: InquiryStatus;
  assignedStaffId?: string;
  source: LeadSource;
  clientId?: string;
  createdAt: string;
  updatedAt: string;
  notes: InternalNote[];
  history: InquiryHistoryEntry[];
}

export type LeadSource =
  | "website"
  | "ai_receptionist"
  | "phone"
  | "referral"
  | "walk_in"
  | "other";

export interface InquiryHistoryEntry {
  id: string;
  status: InquiryStatus;
  changedBy: string;
  changedAt: string;
}

export interface Consultation {
  id: string;
  organizationId: string;
  inquiryId?: string;
  clientId?: string;
  clientName: string;
  clientEmail: string;
  practiceArea: PracticeAreaSlug | "general";
  attorneyId: string;
  scheduledAt: string; // ISO
  durationMinutes: number;
  status: "scheduled" | "completed" | "cancelled" | "no_show";
  location: string;
  notes?: string;
  reminderSent: boolean;
  createdAt: string;
}

export interface Appointment {
  id: string;
  organizationId: string;
  consultationId: string;
  title: string;
  start: string;
  end: string;
  staffId: string;
  status: "scheduled" | "completed" | "cancelled";
}

export interface PracticeArea {
  slug: PracticeAreaSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: string;
  overview: string[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export interface Conversation {
  id: string;
  organizationId: string;
  visitorId: string;
  channel: "web" | "phone";
  category?: PracticeAreaSlug | "general";
  status: "open" | "resolved" | "escalated";
  consent: boolean;
  contactCaptured: boolean;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

export interface Message {
  id: string;
  conversationId: string;
  role: "visitor" | "receptionist" | "staff";
  content: string;
  createdAt: string;
  quickReplies?: string[];
}

export interface FollowUpTask {
  id: string;
  organizationId: string;
  inquiryId?: string;
  clientId?: string;
  title: string;
  dueAt: string;
  assigneeId?: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
}

export interface DocumentRecord {
  id: string;
  organizationId: string;
  clientId?: string;
  inquiryId?: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string;
  uploadedAt: string;
  category: string;
  // In demo we store a data URL so downloads work without external storage
  dataUrl?: string;
}

export interface AuditLog {
  id: string;
  organizationId: string;
  actorId: string;
  actorName: string;
  action: string;
  targetType: string;
  targetId: string;
  createdAt: string;
  metadata?: Record<string, string>;
}

export interface OrganizationSettings {
  organizationId: string;
  businessHours: { day: string; open: string; close: string; closed: boolean }[];
  consultationDuration: number;
  reminderHoursBefore: number;
  aiEnabled: boolean;
  aiEscalationEmail: string;
  notifications: { email: boolean; sms: boolean; push: boolean };
  leadSources: LeadSource[];
}

export interface Session {
  userId: string;
  organizationId: string;
  role: Role;
  name: string;
  portal: boolean;
  clientId?: string;
}

// The full firm dataset handed to the client store (staff view).
export interface FirmState {
  inquiries: Inquiry[];
  clients: Client[];
  consultations: Consultation[];
  tasks: FollowUpTask[];
  conversations: Conversation[];
  documents: DocumentRecord[];
  settings: OrganizationSettings;
  auditLogs: AuditLog[];
}