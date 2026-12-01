// Seed the LegalFlow AI demo into Supabase.
// Run: node --env-file=.env.local scripts/seed.mjs
//
// Idempotent: re-running wipes the firm's data and re-inserts it. Auth users
// are created only if missing. Uses the service-role key (bypasses RLS).

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (.env.local)");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const ORG_SLUG = "sterling-associates";
const PASSWORD = "Demo123!";

const must = (res, label) => {
  if (res.error) {
    console.error(`FAIL ${label}: ${res.error.message}`);
    throw res.error;
  }
  return res.data;
};

const staffSeed = [
  { name: "Victoria Sterling", role: "owner", title: "Managing Partner", email: "demo@legalflow.ai", phone: "(415) 555-0142", color: "#0b1f3a", areas: ["divorce-separation", "property-division", "spousal-support"] },
  { name: "Marcus Chen", role: "attorney", title: "Partner, Custody & Parenting", email: "attorney@legalflow.ai", phone: "(415) 555-0177", color: "#3d6a99", areas: ["child-custody", "parenting-arrangements"] },
  { name: "Alana Brooks", role: "attorney", title: "Attorney, Family Safety", email: "alana.brooks@legalflow.ai", phone: "(415) 555-0163", color: "#8a9a8b", areas: ["domestic-violence", "child-custody"] },
  { name: "Priya Nair", role: "receptionist", title: "Client Intake Lead", email: "reception@legalflow.ai", phone: "(415) 555-0100", color: "#c9a96a", areas: ["general"] },
  { name: "Daniel Okafor", role: "paralegal", title: "Paralegal", email: "daniel.okafor@legalflow.ai", phone: "(415) 555-0115", color: "#4a5568", areas: ["property-division", "child-support"] },
];

const clientSeed = [
  { name: "Jordan Whitfield", email: "jordan.whitfield@example.com", phone: "(415) 555-8811", contact: "email", portal: true, user: true, notes: "Divorce + property division. Prefers email." },
  { name: "Simone Alvarez", email: "simone.alvarez@example.com", phone: "(415) 555-8822", contact: "phone", portal: false, user: false, notes: "Child custody modification." },
  { name: "Trevor Nguyen", email: "trevor.nguyen@example.com", phone: "(415) 555-8833", contact: "email", portal: false, user: false, notes: "Business valuation in property division." },
  { name: "Amara Osei", email: "amara.osei@example.com", phone: "(415) 555-8844", contact: "phone", portal: false, user: false, notes: "Safety-sensitive. Secure outreach only." },
  { name: "Rebecca Lin", email: "rebecca.lin@example.com", phone: "(415) 555-8855", contact: "email", portal: false, user: false, notes: "Child support questions." },
  { name: "Gregory Patel", email: "gregory.patel@example.com", phone: "(415) 555-8866", contact: "email", portal: false, user: false, notes: "Spousal support consultation completed." },
];

const inquirySeed = [
  { reference: "SA-2026-1042", name: "Jordan Whitfield", email: "jordan.whitfield@example.com", phone: "(415) 555-8811", contact: "email", category: "divorce-separation", description: "Considering divorce after 12 years; primary concern is dividing the family home and retirement accounts.", status: "consultation_scheduled", source: "website", clientEmail: "jordan.whitfield@example.com", staffEmail: "demo@legalflow.ai", created: "2026-11-24T15:00:00Z" },
  { reference: "SA-2026-1043", name: "Simone Alvarez", email: "simone.alvarez@example.com", phone: "(415) 555-8822", contact: "phone", category: "child-custody", description: "Existing custody order needs modification after a relocation. Wants to understand next steps.", status: "contacted", source: "ai_receptionist", clientEmail: "simone.alvarez@example.com", staffEmail: "attorney@legalflow.ai", created: "2026-11-25T13:20:00Z" },
  { reference: "SA-2026-1044", name: "Rebecca Lin", email: "rebecca.lin@example.com", phone: "(415) 555-8855", contact: "email", category: "child-support", description: "Questions about recalculation after a job change.", status: "awaiting_review", source: "website", clientEmail: "rebecca.lin@example.com", staffEmail: "reception@legalflow.ai", created: "2026-11-27T08:15:00Z" },
  { reference: "SA-2026-1045", name: "Trevor Nguyen", email: "trevor.nguyen@example.com", phone: "(415) 555-8833", contact: "email", category: "property-division", description: "Owns a small business; worried about valuation and equitable distribution.", status: "consultation_scheduled", source: "referral", clientEmail: "trevor.nguyen@example.com", staffEmail: "demo@legalflow.ai", created: "2026-11-26T18:00:00Z" },
  { reference: "SA-2026-1046", name: "Amara Osei", email: "amara.osei@example.com", phone: "(415) 555-8844", contact: "phone", category: "domestic-violence", description: "Requested help with a protective order. Prefers phone and secure contact only.", status: "contacted", source: "phone", clientEmail: "amara.osei@example.com", staffEmail: "alana.brooks@legalflow.ai", created: "2026-11-28T08:15:00Z" },
  { reference: "SA-2026-1047", name: "Nadia Hassan", email: "nadia.hassan@example.com", phone: "(415) 555-8877", contact: "email", category: "general", description: "New inquiry via the AI receptionist about parenting time.", status: "new", source: "ai_receptionist", clientEmail: null, staffEmail: null, created: "2026-11-29T19:35:00Z" },
  { reference: "SA-2026-1039", name: "Gregory Patel", email: "gregory.patel@example.com", phone: "(415) 555-8866", contact: "email", category: "spousal-support", description: "Consultation completed; reviewing proposal.", status: "converted", source: "website", clientEmail: "gregory.patel@example.com", staffEmail: "demo@legalflow.ai", created: "2026-11-01T10:00:00Z" },
  { reference: "SA-2026-1035", name: "Helen Park", email: "helen.park@example.com", phone: "(415) 555-8899", contact: "phone", category: "parenting-arrangements", description: "Cancelled consultation; may return later.", status: "closed", source: "website", clientEmail: null, staffEmail: "attorney@legalflow.ai", created: "2026-10-13T11:00:00Z" },
];

async function findOrCreateUser(email, name) {
  let page = 1;
  for (;;) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const hit = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (hit) return hit;
    if (data.users.length < 200) break;
    page += 1;
  }
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: PASSWORD,
    email_confirm: true,
    user_metadata: { name },
  });
  if (error) throw error;
  return data.user;
}

async function main() {
  console.log("Seeding", url, "...");

  // Organization (single-tenant) ------------------------------------------
  must(
    await admin.from("organizations").upsert(
      {
        name: "Sterling & Associates Family Law",
        slug: ORG_SLUG,
        email: "hello@sterlinglaw.example",
        phone: "(415) 555-0100",
        address: "120 Montgomery Street, Suite 1400, San Francisco, CA 94104",
      },
      { onConflict: "slug" },
    ),
    "upsert organization",
  );
  const org = must(
    await admin.from("organizations").select("id").eq("slug", ORG_SLUG).single(),
    "select organization",
  );
  const orgId = org.id;
  console.log("org:", orgId);

  // Wipe firm data (keep auth users) --------------------------------------
  for (const t of [
    "audit_logs", "messages", "conversations", "documents", "follow_up_tasks",
    "appointments", "consultations", "inquiry_history", "inquiry_notes", "inquiries",
    "clients", "staff_profiles", "users", "organization_settings",
  ]) {
    await admin.from(t).delete().eq("organization_id", orgId);
  }

  // Practice areas (global) ----------------------------------------------
  const areas = [
    ["divorce-separation", "Divorce & Separation", "Divorce", "Clarity through the end of a marriage."],
    ["child-custody", "Child Custody", "Custody", "Protecting your relationship with your children."],
    ["child-support", "Child Support", "Support", "Fair, accurate support calculations."],
    ["spousal-support", "Spousal Support", "Alimony", "Stability through financial transition."],
    ["property-division", "Property Division", "Property", "Fair division of marital assets."],
    ["parenting-arrangements", "Parenting Arrangements", "Parenting", "Workable plans that put kids first."],
    ["domestic-violence", "Domestic Violence", "Safety", "Discreet, urgent protection for your family."],
    ["general", "General Inquiry", "General", "We'll point you to the right help."],
  ].map(([slug, name, short_name, tagline]) => ({
    slug, name, short_name, tagline,
    description: tagline,
    icon: "scale",
    overview: [tagline],
    process: [],
    faqs: [],
  }));
  must(await admin.from("practice_areas").upsert(areas, { onConflict: "slug" }), "practice areas");

  // Settings --------------------------------------------------------------
  must(
    await admin.from("organization_settings").upsert(
      {
        organization_id: orgId,
        business_hours: [
          { day: "Mon-Fri", hours: "9:00 AM - 6:00 PM" },
          { day: "Sat", hours: "By appointment" },
          { day: "Sun", hours: "Closed" },
        ],
        consultation_duration: 45,
        reminder_hours_before: 24,
        ai_enabled: true,
        ai_escalation_email: "intake@sterlinglaw.example",
        notifications: { email: true, sms: false, push: true },
        lead_sources: ["website", "ai_receptionist", "phone", "referral", "walk_in", "other"],
      },
      { onConflict: "organization_id" },
    ),
    "settings",
  );

  // Auth users + public.users --------------------------------------------
  const staffUsers = {};
  for (const s of staffSeed) {
    const user = await findOrCreateUser(s.email, s.name);
    staffUsers[s.email] = user.id;
    must(
      await admin.from("users").upsert(
        { id: user.id, organization_id: orgId, email: s.email, name: s.name, role: s.role, is_portal_user: false },
        { onConflict: "id" },
      ),
      `public user ${s.email}`,
    );
  }
  const portalEmail = "jordan.whitfield@example.com";
  const portalUser = await findOrCreateUser(portalEmail, "Jordan Whitfield");
  must(
    await admin.from("users").upsert(
      { id: portalUser.id, organization_id: orgId, email: portalEmail, name: "Jordan Whitfield", role: "receptionist", is_portal_user: true },
      { onConflict: "id" },
    ),
    "portal public user",
  );

  // Staff profiles --------------------------------------------------------
  const staffRows = staffSeed.map((s) => ({
    organization_id: orgId,
    user_id: staffUsers[s.email] ?? null,
    name: s.name,
    role: s.role,
    title: s.title,
    email: s.email,
    phone: s.phone,
    avatar_color: s.color,
    bio: null,
    bar_number: null,
    practice_area_slugs: s.areas,
    active: true,
  }));
  const insertedStaff = must(await admin.from("staff_profiles").insert(staffRows).select("id,email"), "staff");
  const staffIdByEmail = Object.fromEntries(insertedStaff.map((s) => [s.email, s.id]));

  // Clients ---------------------------------------------------------------
  const clientRows = clientSeed.map((c) => ({
    organization_id: orgId,
    user_id: c.user ? portalUser.id : null,
    name: c.name,
    email: c.email,
    phone: c.phone,
    preferred_contact: c.contact,
    portal_access: c.portal,
    notes: c.notes,
  }));
  const insertedClients = must(await admin.from("clients").insert(clientRows).select("id,email"), "clients");
  const clientIdByEmail = Object.fromEntries(insertedClients.map((c) => [c.email, c.id]));

  // Inquiries -------------------------------------------------------------
  const inquiryRows = inquirySeed.map((q) => ({
    organization_id: orgId,
    reference: q.reference,
    name: q.name,
    email: q.email,
    phone: q.phone,
    preferred_contact: q.contact,
    category: q.category,
    description: q.description,
    consent: true,
    status: q.status,
    assigned_staff_id: q.staffEmail ? staffIdByEmail[q.staffEmail] ?? null : null,
    source: q.source,
    client_id: q.clientEmail ? clientIdByEmail[q.clientEmail] ?? null : null,
    created_at: q.created,
    updated_at: q.created,
  }));
  const insertedInquiries = must(await admin.from("inquiries").insert(inquiryRows).select("id,reference"), "inquiries");
  const inquiryIdByRef = Object.fromEntries(insertedInquiries.map((i) => [i.reference, i.id]));

  // Notes + history -------------------------------------------------------
  must(
    await admin.from("inquiry_notes").insert([
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1042"], author_name: "Priya Nair", body: "Spoke with Jordan; scheduling initial consult with Victoria." },
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1046"], author_name: "Alana Brooks", body: "Secure outreach only. Do not send automated reminders." },
    ]),
    "notes",
  );
  must(
    await admin.from("inquiry_history").insert([
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1042"], status: "new", changed_by: "System", changed_at: "2026-11-24T15:00:00Z" },
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1042"], status: "consultation_scheduled", changed_by: "Priya Nair", changed_at: "2026-11-24T16:10:00Z" },
    ]),
    "history",
  );

  // Consultations ---------------------------------------------------------
  const consultationRows = [
    { clientEmail: "jordan.whitfield@example.com", inquiryRef: "SA-2026-1042", name: "Jordan Whitfield", area: "divorce-separation", staffEmail: "demo@legalflow.ai", when: "2026-12-08T14:00:00Z", dur: 45, status: "scheduled", loc: "Video Call" },
    { clientEmail: "trevor.nguyen@example.com", inquiryRef: "SA-2026-1045", name: "Trevor Nguyen", area: "property-division", staffEmail: "demo@legalflow.ai", when: "2026-12-03T17:00:00Z", dur: 45, status: "scheduled", loc: "Phone Call" },
    { clientEmail: "simone.alvarez@example.com", inquiryRef: "SA-2026-1043", name: "Simone Alvarez", area: "child-custody", staffEmail: "attorney@legalflow.ai", when: "2026-12-01T16:30:00Z", dur: 30, status: "scheduled", loc: "In Person" },
    { clientEmail: "gregory.patel@example.com", inquiryRef: "SA-2026-1039", name: "Gregory Patel", area: "spousal-support", staffEmail: "demo@legalflow.ai", when: "2026-11-05T18:00:00Z", dur: 45, status: "completed", loc: "Video Call" },
    { clientEmail: null, inquiryRef: "SA-2026-1035", name: "Helen Park", area: "parenting-arrangements", staffEmail: "attorney@legalflow.ai", when: "2026-10-14T15:00:00Z", dur: 30, status: "cancelled", loc: "Phone Call" },
    { clientEmail: "amara.osei@example.com", inquiryRef: "SA-2026-1046", name: "Amara Osei", area: "domestic-violence", staffEmail: "alana.brooks@legalflow.ai", when: "2026-12-02T18:30:00Z", dur: 45, status: "scheduled", loc: "In Person" },
  ].map((c) => ({
    organization_id: orgId,
    inquiry_id: inquiryIdByRef[c.inquiryRef] ?? null,
    client_id: c.clientEmail ? clientIdByEmail[c.clientEmail] ?? null : null,
    client_name: c.name,
    client_email: c.clientEmail,
    practice_area: c.area,
    attorney_id: c.staffEmail ? staffIdByEmail[c.staffEmail] ?? null : null,
    scheduled_at: c.when,
    duration_minutes: c.dur,
    status: c.status,
    location: c.loc,
    reminder_sent: c.status === "scheduled" && c.area !== "domestic-violence",
  }));
  must(await admin.from("consultations").insert(consultationRows), "consultations");

  // Tasks -----------------------------------------------------------------
  must(
    await admin.from("follow_up_tasks").insert([
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1043"], title: "Follow up with Simone Alvarez re: custody modification", due_at: "2026-12-02T17:00:00Z", assignee_id: staffIdByEmail["attorney@legalflow.ai"], priority: "high", completed: false },
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1044"], title: "Respond to Rebecca Lin child support question", due_at: "2026-12-01T12:00:00Z", assignee_id: staffIdByEmail["reception@legalflow.ai"], priority: "medium", completed: false },
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1046"], title: "Secure outreach to Amara Osei via portal only", due_at: "2026-12-01T09:00:00Z", assignee_id: staffIdByEmail["alana.brooks@legalflow.ai"], priority: "high", completed: false },
      { organization_id: orgId, inquiry_id: inquiryIdByRef["SA-2026-1047"], title: "Send consultation info to Nadia Hassan", due_at: "2026-11-30T17:00:00Z", assignee_id: staffIdByEmail["reception@legalflow.ai"], priority: "low", completed: true },
    ]),
    "tasks",
  );

  // Documents (metadata; storage_path null for seed) ----------------------
  must(
    await admin.from("documents").insert([
      { organization_id: orgId, client_id: clientIdByEmail["jordan.whitfield@example.com"], name: "Jordan_Whitfield_Intake_Form.pdf", mime_type: "application/pdf", size_bytes: 184320, uploaded_by: "Jordan Whitfield", category: "Intake" },
      { organization_id: orgId, client_id: clientIdByEmail["jordan.whitfield@example.com"], name: "Marriage_Certificate.pdf", mime_type: "application/pdf", size_bytes: 98304, uploaded_by: "Jordan Whitfield", category: "Identity" },
      { organization_id: orgId, client_id: clientIdByEmail["trevor.nguyen@example.com"], name: "Business_Valuation_Draft.pdf", mime_type: "application/pdf", size_bytes: 512000, uploaded_by: "Daniel Okafor", category: "Financial" },
    ]),
    "documents",
  );

  // Conversation + messages ----------------------------------------------
  const conv = must(
    await admin.from("conversations").insert({
      organization_id: orgId,
      visitor_id: "vis_demo_1",
      channel: "web",
      category: "general",
      status: "open",
      consent: true,
      contact_captured: true,
    }).select("id").single(),
    "conversation",
  );
  must(
    await admin.from("messages").insert([
      { organization_id: orgId, conversation_id: conv.id, role: "visitor", content: "Hi, I need help understanding my options for custody." },
      { organization_id: orgId, conversation_id: conv.id, role: "receptionist", content: "I can help you get started. Could I get your name and the best way to reach you?" },
      { organization_id: orgId, conversation_id: conv.id, role: "visitor", content: "Nadia Hassan, nadia.hassan@example.com." },
    ]),
    "messages",
  );

  // Audit log -------------------------------------------------------------
  must(
    await admin.from("audit_logs").insert([
      { organization_id: orgId, actor_name: "Priya Nair", action: "inquiry.status_changed", target_type: "inquiry", target_id: inquiryIdByRef["SA-2026-1042"], metadata: { from: "contacted", to: "consultation_scheduled" } },
      { organization_id: orgId, actor_name: "System", action: "inquiry.created", target_type: "inquiry", target_id: inquiryIdByRef["SA-2026-1047"], metadata: { source: "ai_receptionist" } },
    ]),
    "audit",
  );

  console.log("DONE. Demo logins (password:", PASSWORD + ")");
  for (const s of staffSeed) console.log("  staff:", s.email, "-", s.role);
  console.log("  portal:", portalEmail);
  console.log("org id:", orgId);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
