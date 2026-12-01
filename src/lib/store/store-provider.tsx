"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type {
  Inquiry,
  InquiryStatus,
  Consultation,
  Client,
  FollowUpTask,
  Conversation,
  Message,
  DocumentRecord,
  OrganizationSettings,
  AuditLog,
  Session,
  PracticeAreaSlug,
  ContactMethod,
  LeadSource,
  Role,
} from "@/lib/types";
import {
  ORG_ID,
  organization,
  users,
  staffProfiles,
  clients as seedClients,
  inquiries as seedInquiries,
  consultations as seedConsultations,
  followUpTasks as seedTasks,
  conversations as seedConversations,
  documents as seedDocuments,
  auditLogs as seedAuditLogs,
  organizationSettings as seedSettings,
} from "@/lib/data/seed";

const STORAGE_KEY = "legalflow_state_v1";

interface PersistedState {
  inquiries: Inquiry[];
  clients: Client[];
  consultations: Consultation[];
  tasks: FollowUpTask[];
  conversations: Conversation[];
  documents: DocumentRecord[];
  settings: OrganizationSettings;
  auditLogs: AuditLog[];
}

interface StoreValue extends PersistedState {
  session: Session | null;
  // auth
  signIn: (email: string, role?: Role, portal?: boolean) => boolean;
  signOut: () => void;
  // inquiries
  createInquiry: (input: NewInquiryInput) => Inquiry;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  assignInquiry: (id: string, staffId: string) => void;
  addInquiryNote: (id: string, body: string) => void;
  // consultations
  createConsultation: (input: NewConsultationInput) => Consultation;
  updateConsultationStatus: (id: string, status: Consultation["status"]) => void;
  rescheduleConsultation: (id: string, scheduledAt: string) => void;
  // tasks
  toggleTask: (id: string) => void;
  addTask: (input: { title: string; dueAt: string; priority: FollowUpTask["priority"]; inquiryId?: string; assigneeId?: string }) => void;
  // conversations
  addMessage: (conversationId: string, role: Message["role"], content: string, quickReplies?: string[]) => void;
  updateConversation: (id: string, patch: Partial<Pick<Conversation, "status" | "category" | "contactCaptured" | "consent">>) => void;
  // documents
  addDocument: (doc: Omit<DocumentRecord, "id" | "uploadedAt">) => void;
  removeDocument: (id: string) => void;
  // clients
  updateClient: (id: string, patch: Partial<Pick<Client, "name" | "email" | "phone" | "preferredContact">>) => void;
  // settings
  updateSettings: (patch: Partial<OrganizationSettings>) => void;
  resetDemo: () => void;
}

export interface NewInquiryInput {
  name: string;
  email: string;
  phone: string;
  preferredContact: ContactMethod;
  category: PracticeAreaSlug | "general";
  description: string;
  preferredDate?: string;
  consent: boolean;
  source?: LeadSource;
}

export interface NewConsultationInput {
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

const StoreContext = createContext<StoreValue | null>(null);

function buildInitialState(): PersistedState {
  return {
    inquiries: seedInquiries,
    clients: seedClients,
    consultations: seedConsultations,
    tasks: seedTasks,
    conversations: seedConversations,
    documents: seedDocuments,
    settings: seedSettings,
    auditLogs: seedAuditLogs,
  };
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function now() {
  return new Date().toISOString();
}

function reference() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `SA-${new Date().getFullYear()}-${n}`;
}

function readStoredState(): PersistedState {
  if (typeof window === "undefined") return buildInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      return { ...buildInitialState(), ...parsed };
    }
  } catch {
    // ignore corrupt storage
  }
  return buildInitialState();
}

function readStoredSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY}_session`);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(readStoredState);
  const [session, setSession] = useState<Session | null>(readStoredSession);

  // Persist state to localStorage. Guard for server-rendered rendering.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // quota / unavailable
    }
  }, [state]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (session) localStorage.setItem(`${STORAGE_KEY}_session`, JSON.stringify(session));
      else localStorage.removeItem(`${STORAGE_KEY}_session`);
    } catch {
      // ignore
    }
  }, [session]);

  const log = useCallback(
    (action: string, targetType: string, targetId: string, metadata?: Record<string, string>) => {
      setState((s) => {
        const entry: AuditLog = {
          id: uid("log"),
          organizationId: ORG_ID,
          actorId: session?.userId ?? "system",
          actorName: session?.name ?? "System",
          action,
          targetType,
          targetId,
          createdAt: now(),
          metadata,
        };
        return { ...s, auditLogs: [entry, ...s.auditLogs].slice(0, 200) };
      });
    },
    [session],
  );

  const signIn = useCallback((email: string, role: Role = "owner", portal = false) => {
    if (portal) {
      const client = state.clients.find(
        (c) => c.email.toLowerCase() === email.toLowerCase(),
      );
      const s: Session = {
        userId: client?.id ?? "cli_1",
        organizationId: ORG_ID,
        role,
        name: client?.name ?? "Jordan Whitfield",
        portal: true,
        clientId: client?.id ?? "cli_1",
      };
      setSession(s);
      return true;
    }
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    const effectiveRole = user?.role ?? role;
    const name = user?.name ?? "Demo User";
    const s: Session = {
      userId: user?.id ?? "usr_demo",
      organizationId: ORG_ID,
      role: effectiveRole,
      name,
      portal: false,
    };
    setSession(s);
    return true;
  }, [state.clients]);

  const signOut = useCallback(() => setSession(null), []);

  const createInquiry = useCallback(
    (input: NewInquiryInput) => {
      const ts = now();
      const inquiry: Inquiry = {
        id: uid("inq"),
        organizationId: ORG_ID,
        reference: reference(),
        name: input.name,
        email: input.email,
        phone: input.phone,
        preferredContact: input.preferredContact,
        category: input.category,
        description: input.description,
        preferredDate: input.preferredDate,
        consent: input.consent,
        status: "new",
        source: input.source ?? "website",
        createdAt: ts,
        updatedAt: ts,
        notes: [],
        history: [{ id: uid("hist"), status: "new", changedBy: session?.name ?? "AI Receptionist", changedAt: ts }],
      };
      setState((s) => ({ ...s, inquiries: [inquiry, ...s.inquiries] }));
      log("inquiry.created", "inquiry", inquiry.id);
      return inquiry;
    },
    [session, log],
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: InquiryStatus) => {
      const ts = now();
      setState((s) => ({
        ...s,
        inquiries: s.inquiries.map((i) =>
          i.id === id
            ? {
                ...i,
                status,
                updatedAt: ts,
                history: [
                  ...i.history,
                  { id: uid("hist"), status, changedBy: session?.name ?? "System", changedAt: ts },
                ],
              }
            : i,
        ),
      }));
      log("inquiry.status_changed", "inquiry", id, { to: status });
    },
    [session, log],
  );

  const assignInquiry = useCallback(
    (id: string, staffId: string) => {
      setState((s) => ({
        ...s,
        inquiries: s.inquiries.map((i) =>
          i.id === id ? { ...i, assignedStaffId: staffId, updatedAt: now() } : i,
        ),
      }));
      log("inquiry.assigned", "inquiry", id, { staffId });
    },
    [log],
  );

  const addInquiryNote = useCallback(
    (id: string, body: string) => {
      const ts = now();
      setState((s) => ({
        ...s,
        inquiries: s.inquiries.map((i) =>
          i.id === id
            ? {
                ...i,
                updatedAt: ts,
                notes: [
                  ...i.notes,
                  {
                    id: uid("note"),
                    inquiryId: id,
                    authorId: session?.userId ?? "system",
                    authorName: session?.name ?? "System",
                    body,
                    createdAt: ts,
                  },
                ],
              }
            : i,
        ),
      }));
      log("inquiry.note_added", "inquiry", id);
    },
    [session, log],
  );

  const createConsultation = useCallback(
    (input: NewConsultationInput) => {
      const ts = now();
      const consultation: Consultation = {
        id: uid("con"),
        organizationId: ORG_ID,
        inquiryId: input.inquiryId,
        clientId: input.clientId,
        clientName: input.clientName,
        clientEmail: input.clientEmail,
        practiceArea: input.practiceArea,
        attorneyId: input.attorneyId,
        scheduledAt: input.scheduledAt,
        durationMinutes: input.durationMinutes ?? 45,
        status: "scheduled",
        location: input.location,
        notes: input.notes,
        reminderSent: false,
        createdAt: ts,
      };
      setState((s) => ({ ...s, consultations: [consultation, ...s.consultations] }));
      log("consultation.created", "consultation", consultation.id);
      return consultation;
    },
    [log],
  );

  const updateConsultationStatus = useCallback(
    (id: string, status: Consultation["status"]) => {
      setState((s) => ({
        ...s,
        consultations: s.consultations.map((c) => (c.id === id ? { ...c, status } : c)),
      }));
      log("consultation.status_changed", "consultation", id, { to: status });
    },
    [log],
  );

  const rescheduleConsultation = useCallback(
    (id: string, scheduledAt: string) => {
      setState((s) => ({
        ...s,
        consultations: s.consultations.map((c) =>
          c.id === id ? { ...c, scheduledAt, reminderSent: false } : c,
        ),
      }));
      log("consultation.rescheduled", "consultation", id, { scheduledAt });
    },
    [log],
  );

  const toggleTask = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    }));
  }, []);

  const addTask = useCallback<StoreValue["addTask"]>(
    (input) => {
      const task: FollowUpTask = {
        id: uid("task"),
        organizationId: ORG_ID,
        title: input.title,
        dueAt: input.dueAt,
        priority: input.priority,
        inquiryId: input.inquiryId,
        assigneeId: input.assigneeId,
        completed: false,
        createdAt: now(),
      };
      setState((s) => ({ ...s, tasks: [task, ...s.tasks] }));
    },
    [],
  );

  const addMessage = useCallback<StoreValue["addMessage"]>(
    (conversationId, role, content, quickReplies) => {
      const ts = now();
      setState((s) => ({
        ...s,
        conversations: s.conversations.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                updatedAt: ts,
                messages: [
                  ...c.messages,
                  { id: uid("msg"), conversationId, role, content, createdAt: ts, quickReplies },
                ],
              }
            : c,
        ),
      }));
    },
    [],
  );

  const updateConversation = useCallback<StoreValue["updateConversation"]>((id, patch) => {
    setState((s) => ({
      ...s,
      conversations: s.conversations.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const addDocument = useCallback<StoreValue["addDocument"]>(
    (doc) => {
      const record: DocumentRecord = { ...doc, id: uid("doc"), uploadedAt: now() };
      setState((s) => ({ ...s, documents: [record, ...s.documents] }));
      log("document.uploaded", "document", record.id);
    },
    [log],
  );

  const removeDocument = useCallback(
    (id: string) => {
      setState((s) => ({ ...s, documents: s.documents.filter((d) => d.id !== id) }));
      log("document.removed", "document", id);
    },
    [log],
  );

  const updateClient = useCallback(
    (id: string, patch: Partial<Pick<Client, "name" | "email" | "phone" | "preferredContact">>) => {
      setState((s) => ({
        ...s,
        clients: s.clients.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      }));
      log("client.updated", "client", id);
    },
    [log],
  );

  const updateSettings = useCallback((patch: Partial<OrganizationSettings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(buildInitialState());
    setSession(null);
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      ...state,
      session,
      signIn,
      signOut,
      createInquiry,
      updateInquiryStatus,
      assignInquiry,
      addInquiryNote,
      createConsultation,
      updateConsultationStatus,
      rescheduleConsultation,
      toggleTask,
      addTask,
      addMessage,
      updateConversation,
      addDocument,
      removeDocument,
      updateClient,
      updateSettings,
      resetDemo,
    }),
    [
      state,
      session,
      signIn,
      signOut,
      createInquiry,
      updateInquiryStatus,
      assignInquiry,
      addInquiryNote,
      createConsultation,
      updateConsultationStatus,
      rescheduleConsultation,
      toggleTask,
      addTask,
      addMessage,
      updateConversation,
      addDocument,
      removeDocument,
      updateClient,
      updateSettings,
      resetDemo,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export { organization, users, staffProfiles, ORG_ID };