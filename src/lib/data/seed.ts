import type {
  Organization,
  StaffProfile,
  User,
  Client,
  Inquiry,
  Consultation,
  Appointment,
  PracticeArea,
  FollowUpTask,
  OrganizationSettings,
  Conversation,
  DocumentRecord,
  AuditLog,
} from "@/lib/types";

export const ORG_ID = "org_sterling";

export const organization: Organization = {
  id: ORG_ID,
  name: "Sterling & Associates Family Law",
  slug: "sterling-associates",
  email: "intake@sterlingassociates.example",
  phone: "(415) 555-0142",
  address: "1200 Montgomery Street, Suite 400, San Francisco, CA 94133",
  createdAt: "2019-03-12T09:00:00.000Z",
};

export const users: User[] = [
  {
    id: "usr_owner",
    organizationId: ORG_ID,
    email: "demo@legalflow.ai",
    name: "Victoria Sterling",
    role: "owner",
    passwordHash: "demo",
  },
  {
    id: "usr_attorney",
    organizationId: ORG_ID,
    email: "attorney@legalflow.ai",
    name: "Marcus Chen",
    role: "attorney",
    passwordHash: "demo",
  },
  {
    id: "usr_receptionist",
    organizationId: ORG_ID,
    email: "reception@legalflow.ai",
    name: "Priya Nair",
    role: "receptionist",
    passwordHash: "demo",
  },
];

export const staffProfiles: StaffProfile[] = [
  {
    id: "stf_victoria",
    organizationId: ORG_ID,
    userId: "usr_owner",
    name: "Victoria Sterling",
    role: "owner",
    title: "Founding Partner",
    email: "v.sterling@sterlingassociates.example",
    phone: "(415) 555-0142",
    avatarColor: "#0b1f3a",
    bio: "Victoria founded Sterling & Associates in 2019 after a decade litigating complex family matters. She focuses on high-conflict divorce and complex property division, and is a frequent speaker on collaborative law.",
    barNumber: "CA 284119",
    practiceAreaSlugs: ["divorce-separation", "property-division", "spousal-support"],
    active: true,
  },
  {
    id: "stf_marcus",
    organizationId: ORG_ID,
    userId: "usr_attorney",
    name: "Marcus Chen",
    role: "attorney",
    title: "Senior Associate",
    email: "m.chen@sterlingassociates.example",
    phone: "(415) 555-0188",
    avatarColor: "#1b3a63",
    bio: "Marcus represents parents in custody and support disputes, with a focus on mediation-first resolution. He is fluent in Mandarin and Spanish and volunteers with family mediation clinics.",
    barNumber: "CA 312774",
    practiceAreaSlugs: ["child-custody", "child-support", "parenting-arrangements"],
    active: true,
  },
  {
    id: "stf_alana",
    organizationId: ORG_ID,
    userId: "usr_attorney",
    name: "Alana Brooks",
    role: "attorney",
    title: "Associate",
    email: "a.brooks@sterlingassociates.example",
    phone: "(415) 555-0163",
    avatarColor: "#4a5568",
    bio: "Alana works with survivors of domestic violence and guides clients through protective order proceedings with trauma-informed care. She coordinates closely with local advocacy organizations.",
    barNumber: "CA 341902",
    practiceAreaSlugs: ["domestic-violence", "child-custody", "parenting-arrangements"],
    active: true,
  },
  {
    id: "stf_priya",
    organizationId: ORG_ID,
    userId: "usr_receptionist",
    name: "Priya Nair",
    role: "receptionist",
    title: "Client Intake Coordinator",
    email: "p.nair@sterlingassociates.example",
    phone: "(415) 555-0170",
    avatarColor: "#8a9a8b",
    bio: "Priya is the first point of contact for new clients and oversees intake, scheduling, and follow-ups.",
    active: true,
  },
  {
    id: "stf_daniel",
    organizationId: ORG_ID,
    userId: "usr_attorney",
    name: "Daniel Okafor",
    role: "paralegal",
    title: "Senior Paralegal",
    email: "d.okafor@sterlingassociates.example",
    phone: "(415) 555-0191",
    avatarColor: "#c9a96a",
    bio: "Daniel manages discovery, document preparation, and case timelines across the firm's active matters.",
    active: true,
  },
];

export const practiceAreas: PracticeArea[] = [
  {
    slug: "divorce-separation",
    name: "Divorce & Separation",
    shortName: "Divorce",
    tagline: "A steady hand through a difficult transition.",
    description:
      "We guide clients through every stage of divorce and legal separation, from filing to final judgment, with an emphasis on protecting your interests and your family's future.",
    icon: "scale",
    overview: [
      "Divorce is one of life's most challenging transitions. Our attorneys combine rigorous preparation with a calm, strategic approach to help you move forward with confidence.",
      "We handle both contested and uncontested matters, and we explore mediation and collaborative options whenever they serve your goals.",
    ],
    process: [
      { title: "Initial Consultation", body: "We listen to your situation, explain your options, and outline a plan." },
      { title: "Filing & Discovery", body: "We prepare and file the necessary documents and gather financial information." },
      { title: "Negotiation", body: "We pursue a fair settlement through negotiation or mediation where possible." },
      { title: "Resolution", body: "We finalize your judgment and help you plan for the next chapter." },
    ],
    faqs: [
      { q: "How long does a divorce take in California?", a: "California requires a minimum six-month waiting period from service before a divorce can be finalized. The overall timeline depends on the complexity of your case and whether it is contested." },
      { q: "Do we have to go to court?", a: "Many cases resolve through negotiation or mediation without a contested trial. We will discuss the approach that best fits your situation." },
    ],
  },
  {
    slug: "child-custody",
    name: "Child Custody",
    shortName: "Custody",
    tagline: "Protecting what matters most.",
    description:
      "We advocate for parenting arrangements that serve your children's best interests, whether through agreement or litigation.",
    icon: "baby",
    overview: [
      "Your children's wellbeing is our priority. We help you develop custody and visitation plans that foster stability and healthy relationships.",
      "We handle both initial custody determinations and modifications when circumstances change.",
    ],
    process: [
      { title: "Assessment", body: "We review your family's needs and the factors courts consider." },
      { title: "Plan Development", body: "We draft a parenting plan focused on your children's best interests." },
      { title: "Negotiation", body: "We work toward agreement, or prepare for court if needed." },
      { title: "Enforcement", body: "We help enforce or modify orders as your family evolves." },
    ],
    faqs: [
      { q: "What does the court consider for custody?", a: "California courts consider the child's health, safety, and welfare, the nature of each parent's relationship with the child, and other factors that affect the child's best interests." },
      { q: "Can custody orders be changed?", a: "Yes. If there is a significant change in circumstances, the court may modify an existing custody order." },
    ],
  },
  {
    slug: "child-support",
    name: "Child Support",
    shortName: "Child Support",
    tagline: "Fair support, clearly calculated.",
    description:
      "We ensure child support is calculated accurately and reflects your children's needs and each parent's circumstances.",
    icon: "hand-coins",
    overview: [
      "Child support in California is calculated using a statewide guideline formula. We make sure the inputs are correct and the outcome is fair.",
      "We also handle modifications and enforcement when circumstances change.",
    ],
    process: [
      { title: "Information Gathering", body: "We collect income and expense information for both parents." },
      { title: "Calculation", body: "We run the guideline calculation and review the result." },
      { title: "Agreement or Order", body: "We negotiate or present the support amount to the court." },
      { title: "Ongoing Support", body: "We help modify or enforce support as needed." },
    ],
    faqs: [
      { q: "How is child support calculated?", a: "California uses a guideline formula based on each parent's income, the amount of time each parent spends with the child, and other factors." },
    ],
  },
  {
    slug: "spousal-support",
    name: "Spousal Support",
    shortName: "Spousal Support",
    tagline: "A fair path to financial independence.",
    description:
      "We help clients seek or respond to spousal support with a clear-eyed assessment of need, ability to pay, and long-term goals.",
    icon: "wallet",
    overview: [
      "Spousal support can be a critical bridge to financial stability. We analyze the statutory factors and advocate for an arrangement that is fair and sustainable.",
      "We handle both temporary and long-term support matters.",
    ],
    process: [
      { title: "Financial Review", body: "We assess income, assets, and needs for both parties." },
      { title: "Strategy", body: "We develop a support strategy aligned with your goals." },
      { title: "Negotiation", body: "We pursue an agreement or litigate where necessary." },
      { title: "Modification", body: "We adjust support when life circumstances change." },
    ],
    faqs: [
      { q: "What factors affect spousal support?", a: "Courts consider the length of the marriage, each party's earning capacity, the standard of living during the marriage, and other statutory factors." },
    ],
  },
  {
    slug: "property-division",
    name: "Property Division",
    shortName: "Property",
    tagline: "Clarity in the division of assets.",
    description:
      "We untangle complex marital estates, from real property and retirement accounts to businesses and investments.",
    icon: "home",
    overview: [
      "Dividing a marital estate requires precision. We identify and value community and separate property and work toward a division that protects your financial future.",
      "We collaborate with financial professionals when valuations are complex.",
    ],
    process: [
      { title: "Inventory", body: "We catalog all assets and debts." },
      { title: "Valuation", body: "We obtain appraisals and account statements." },
      { title: "Characterization", body: "We determine what is community vs. separate property." },
      { title: "Division", body: "We negotiate or litigate a fair division." },
    ],
    faqs: [
      { q: "What is community property?", a: "In California, most assets and debts acquired during the marriage are considered community property and are generally divided equally." },
    ],
  },
  {
    slug: "parenting-arrangements",
    name: "Parenting Arrangements",
    shortName: "Parenting",
    tagline: "Structure that supports your children.",
    description:
      "We craft detailed parenting plans covering schedules, holidays, communication, and decision-making to reduce conflict and provide stability.",
    icon: "users",
    overview: [
      "A well-designed parenting plan reduces conflict and gives children the stability they need. We build plans tailored to your family's rhythms.",
      "We address schedules, transitions, communication protocols, and dispute resolution.",
    ],
    process: [
      { title: "Discovery", body: "We learn your family's routines and priorities." },
      { title: "Drafting", body: "We prepare a comprehensive parenting plan." },
      { title: "Agreement", body: "We finalize the plan through agreement or court order." },
      { title: "Review", body: "We revisit the plan as children grow." },
    ],
    faqs: [
      { q: "What should a parenting plan include?", a: "A strong plan covers regular schedules, holidays and vacations, communication, decision-making authority, and how disputes will be resolved." },
    ],
  },
  {
    slug: "domestic-violence",
    name: "Domestic Violence & Protective Orders",
    shortName: "Protective Orders",
    tagline: "Safety first, with compassion and urgency.",
    description:
      "We help survivors obtain protective orders and navigate family law matters with trauma-informed care and strict confidentiality.",
    icon: "shield",
    overview: [
      "Your safety is the priority. We act quickly to seek protective orders and connect you with support resources.",
      "We handle sensitive matters with discretion and coordinate with advocates and community organizations.",
    ],
    process: [
      { title: "Safety First", body: "We assess immediate safety needs and resources." },
      { title: "Protective Order", body: "We prepare and file for protection where appropriate." },
      { title: "Related Matters", body: "We address custody, support, and divorce connected to the situation." },
      { title: "Ongoing Support", body: "We connect you with advocacy and safety planning resources." },
    ],
    faqs: [
      { q: "What if I am in immediate danger?", a: "If you are in immediate danger, call 911. For confidential support, contact the National Domestic Violence Hotline at 1-800-799-7233." },
      { q: "Is my information kept private?", a: "We treat these matters with the utmost discretion. Please avoid sharing details you are not comfortable putting in writing, and let us know if you need to use a safe device." },
    ],
  },
];

export const clients: Client[] = [
  { id: "cli_1", organizationId: ORG_ID, name: "Jordan Whitfield", email: "jordan.whitfield@example.com", phone: "(415) 555-0110", preferredContact: "email", portalAccess: true, createdAt: "2026-09-14T10:00:00.000Z", notes: "Prefers email. Two children, ages 6 and 9." },
  { id: "cli_2", organizationId: ORG_ID, name: "Simone Alvarez", email: "simone.alvarez@example.com", phone: "(415) 555-0122", preferredContact: "phone", portalAccess: true, createdAt: "2026-10-02T14:30:00.000Z", notes: "Referred by a current client." },
  { id: "cli_3", organizationId: ORG_ID, name: "Rebecca Lin", email: "rebecca.lin@example.com", phone: "(415) 555-0134", preferredContact: "email", portalAccess: false, createdAt: "2026-10-21T09:15:00.000Z" },
  { id: "cli_4", organizationId: ORG_ID, name: "Trevor Nguyen", email: "trevor.nguyen@example.com", phone: "(415) 555-0148", preferredContact: "phone", portalAccess: true, createdAt: "2026-11-05T16:45:00.000Z" },
  { id: "cli_5", organizationId: ORG_ID, name: "Amara Osei", email: "amara.osei@example.com", phone: "(415) 555-0155", preferredContact: "email", portalAccess: false, createdAt: "2026-11-18T11:20:00.000Z", notes: "Sensitive matter — handle with discretion." },
];

const hist = (status: Inquiry["status"], by: string, at: string) => ({
  id: `hist_${status}_${at}`,
  status,
  changedBy: by,
  changedAt: at,
});

export const inquiries: Inquiry[] = [
  {
    id: "inq_1", organizationId: ORG_ID, reference: "SA-2026-1042",
    name: "Jordan Whitfield", email: "jordan.whitfield@example.com", phone: "(415) 555-0110",
    preferredContact: "email", category: "divorce-separation",
    description: "Seeking to file for divorce after 11 years of marriage. Two children. Concerned about the family home and retirement accounts.",
    preferredDate: "2026-12-08", consent: true, status: "consultation_scheduled",
    assignedStaffId: "stf_victoria", source: "website", clientId: "cli_1",
    createdAt: "2026-11-20T10:00:00.000Z", updatedAt: "2026-11-24T15:00:00.000Z",
    notes: [
      { id: "note_1", inquiryId: "inq_1", authorId: "stf_priya", authorName: "Priya Nair", body: "Initial call went well. Client is organized and has documents ready. Scheduled consult with Victoria.", createdAt: "2026-11-21T11:00:00.000Z" },
    ],
    history: [hist("new", "Priya Nair", "2026-11-20T10:05:00.000Z"), hist("awaiting_review", "Priya Nair", "2026-11-20T10:30:00.000Z"), hist("contacted", "Priya Nair", "2026-11-21T11:00:00.000Z"), hist("consultation_scheduled", "Priya Nair", "2026-11-24T15:00:00.000Z")],
  },
  {
    id: "inq_2", organizationId: ORG_ID, reference: "SA-2026-1043",
    name: "Simone Alvarez", email: "simone.alvarez@example.com", phone: "(415) 555-0122",
    preferredContact: "phone", category: "child-custody",
    description: "Requesting modification of existing custody order. Change in work schedule requires a new parenting plan.",
    consent: true, status: "contacted", assignedStaffId: "stf_marcus", source: "referral", clientId: "cli_2",
    createdAt: "2026-11-22T09:30:00.000Z", updatedAt: "2026-11-25T13:20:00.000Z",
    notes: [{ id: "note_2", inquiryId: "inq_2", authorId: "stf_marcus", authorName: "Marcus Chen", body: "Left voicemail. Will follow up Thursday.", createdAt: "2026-11-25T13:20:00.000Z" }],
    history: [hist("new", "Priya Nair", "2026-11-22T09:35:00.000Z"), hist("contacted", "Marcus Chen", "2026-11-25T13:20:00.000Z")],
  },
  {
    id: "inq_3", organizationId: ORG_ID, reference: "SA-2026-1044",
    name: "Rebecca Lin", email: "rebecca.lin@example.com", phone: "(415) 555-0134",
    preferredContact: "email", category: "child-support",
    description: "Question about recalculating child support due to a recent job change.",
    consent: true, status: "new", source: "ai_receptionist", clientId: "cli_3",
    createdAt: "2026-11-27T08:10:00.000Z", updatedAt: "2026-11-27T08:10:00.000Z",
    notes: [], history: [hist("new", "AI Receptionist", "2026-11-27T08:10:00.000Z")],
  },
  {
    id: "inq_4", organizationId: ORG_ID, reference: "SA-2026-1045",
    name: "Trevor Nguyen", email: "trevor.nguyen@example.com", phone: "(415) 555-0148",
    preferredContact: "phone", category: "property-division",
    description: "Complex estate including a small business and multiple investment accounts. Needs valuation guidance.",
    preferredDate: "2026-12-03", consent: true, status: "awaiting_review", assignedStaffId: "stf_victoria", source: "website", clientId: "cli_4",
    createdAt: "2026-11-26T17:45:00.000Z", updatedAt: "2026-11-26T17:45:00.000Z",
    notes: [], history: [hist("new", "Priya Nair", "2026-11-26T17:50:00.000Z"), hist("awaiting_review", "Priya Nair", "2026-11-26T18:00:00.000Z")],
  },
  {
    id: "inq_5", organizationId: ORG_ID, reference: "SA-2026-1046",
    name: "Amara Osei", email: "amara.osei@example.com", phone: "(415) 555-0155",
    preferredContact: "email", category: "domestic-violence",
    description: "Client indicated a need for protective order guidance. Flagged for sensitive handling — partner should not be contacted.",
    consent: true, status: "new", source: "phone", clientId: "cli_5",
    createdAt: "2026-11-28T07:55:00.000Z", updatedAt: "2026-11-28T07:55:00.000Z",
    notes: [{ id: "note_5", inquiryId: "inq_5", authorId: "stf_alana", authorName: "Alana Brooks", body: "Sensitive. Do NOT leave voicemail or send automated messages. Contact only via secure client portal.", createdAt: "2026-11-28T08:10:00.000Z" }],
    history: [hist("new", "Priya Nair", "2026-11-28T08:00:00.000Z")],
  },
  {
    id: "inq_6", organizationId: ORG_ID, reference: "SA-2026-1039",
    name: "Gregory Patel", email: "gregory.patel@example.com", phone: "(415) 555-0166",
    preferredContact: "email", category: "spousal-support",
    description: "Seeking spousal support following a 16-year marriage. Requesting temporary support during proceedings.",
    consent: true, status: "converted", assignedStaffId: "stf_victoria", source: "referral",
    createdAt: "2026-10-30T12:00:00.000Z", updatedAt: "2026-11-15T16:00:00.000Z",
    notes: [{ id: "note_6", inquiryId: "inq_6", authorId: "stf_victoria", authorName: "Victoria Sterling", body: "Retainer signed. Matter opened.", createdAt: "2026-11-15T16:00:00.000Z" }],
    history: [hist("new", "Priya Nair", "2026-10-30T12:05:00.000Z"), hist("contacted", "Priya Nair", "2026-11-01T10:00:00.000Z"), hist("consultation_scheduled", "Priya Nair", "2026-11-05T10:00:00.000Z"), hist("converted", "Victoria Sterling", "2026-11-15T16:00:00.000Z")],
  },
  {
    id: "inq_7", organizationId: ORG_ID, reference: "SA-2026-1035",
    name: "Helen Park", email: "helen.park@example.com", phone: "(415) 555-0177",
    preferredContact: "phone", category: "parenting-arrangements",
    description: "Looking for help drafting a holiday and vacation schedule for a shared custody arrangement.",
    consent: true, status: "closed", assignedStaffId: "stf_marcus", source: "walk_in",
    createdAt: "2026-10-12T14:00:00.000Z", updatedAt: "2026-10-20T09:00:00.000Z",
    notes: [{ id: "note_7", inquiryId: "inq_7", authorId: "stf_marcus", authorName: "Marcus Chen", body: "Client retained a different firm. Closed.", createdAt: "2026-10-20T09:00:00.000Z" }],
    history: [hist("new", "Priya Nair", "2026-10-12T14:05:00.000Z"), hist("contacted", "Marcus Chen", "2026-10-13T11:00:00.000Z"), hist("closed", "Marcus Chen", "2026-10-20T09:00:00.000Z")],
  },
  {
    id: "inq_8", organizationId: ORG_ID, reference: "SA-2026-1047",
    name: "Nadia Hassan", email: "nadia.hassan@example.com", phone: "(415) 555-0181",
    preferredContact: "email", category: "general",
    description: "General question about the firm's process and consultation fees.",
    consent: true, status: "new", source: "ai_receptionist",
    createdAt: "2026-11-29T19:30:00.000Z", updatedAt: "2026-11-29T19:30:00.000Z",
    notes: [], history: [hist("new", "AI Receptionist", "2026-11-29T19:30:00.000Z")],
  },
];

export const consultations: Consultation[] = [
  { id: "con_1", organizationId: ORG_ID, inquiryId: "inq_1", clientId: "cli_1", clientName: "Jordan Whitfield", clientEmail: "jordan.whitfield@example.com", practiceArea: "divorce-separation", attorneyId: "stf_victoria", scheduledAt: "2026-12-08T14:00:00.000Z", durationMinutes: 45, status: "scheduled", location: "Video Call", notes: "Initial consultation", reminderSent: true, createdAt: "2026-11-24T15:00:00.000Z" },
  { id: "con_2", organizationId: ORG_ID, inquiryId: "inq_4", clientId: "cli_4", clientName: "Trevor Nguyen", clientEmail: "trevor.nguyen@example.com", practiceArea: "property-division", attorneyId: "stf_victoria", scheduledAt: "2026-12-03T17:00:00.000Z", durationMinutes: 45, status: "scheduled", location: "Phone Call", reminderSent: false, createdAt: "2026-11-26T18:00:00.000Z" },
  { id: "con_3", organizationId: ORG_ID, clientId: "cli_2", clientName: "Simone Alvarez", clientEmail: "simone.alvarez@example.com", practiceArea: "child-custody", attorneyId: "stf_marcus", scheduledAt: "2026-12-01T16:30:00.000Z", durationMinutes: 30, status: "scheduled", location: "In Person", reminderSent: true, createdAt: "2026-11-25T13:20:00.000Z" },
  { id: "con_4", organizationId: ORG_ID, inquiryId: "inq_6", clientName: "Gregory Patel", clientEmail: "gregory.patel@example.com", practiceArea: "spousal-support", attorneyId: "stf_victoria", scheduledAt: "2026-11-05T18:00:00.000Z", durationMinutes: 45, status: "completed", location: "Video Call", reminderSent: true, createdAt: "2026-11-01T10:00:00.000Z" },
  { id: "con_5", organizationId: ORG_ID, clientName: "Helen Park", clientEmail: "helen.park@example.com", practiceArea: "parenting-arrangements", attorneyId: "stf_marcus", scheduledAt: "2026-10-14T15:00:00.000Z", durationMinutes: 30, status: "cancelled", location: "Phone Call", reminderSent: false, createdAt: "2026-10-13T11:00:00.000Z" },
  { id: "con_6", organizationId: ORG_ID, clientId: "cli_5", clientName: "Amara Osei", clientEmail: "amara.osei@example.com", practiceArea: "domestic-violence", attorneyId: "stf_alana", scheduledAt: "2026-12-02T18:30:00.000Z", durationMinutes: 45, status: "scheduled", location: "In Person", notes: "Secure — do not send automated reminders.", reminderSent: false, createdAt: "2026-11-28T08:15:00.000Z" },
];

export const appointments: Appointment[] = consultations.map((c) => {
  const start = new Date(c.scheduledAt);
  const end = new Date(start.getTime() + c.durationMinutes * 60000);
  return {
    id: `apt_${c.id}`,
    organizationId: ORG_ID,
    consultationId: c.id,
    title: `${c.clientName} — ${c.practiceArea.replace(/-/g, " ")}`,
    start: c.scheduledAt,
    end: end.toISOString(),
    staffId: c.attorneyId,
    status: c.status === "cancelled" ? "cancelled" : c.status === "completed" ? "completed" : "scheduled",
  };
});

export const followUpTasks: FollowUpTask[] = [
  { id: "task_1", organizationId: ORG_ID, inquiryId: "inq_2", title: "Follow up with Simone Alvarez re: custody modification", dueAt: "2026-12-02T17:00:00.000Z", assigneeId: "stf_marcus", completed: false, priority: "high", createdAt: "2026-11-25T13:20:00.000Z" },
  { id: "task_2", organizationId: ORG_ID, inquiryId: "inq_3", title: "Respond to Rebecca Lin child support question", dueAt: "2026-12-01T12:00:00.000Z", assigneeId: "stf_priya", completed: false, priority: "medium", createdAt: "2026-11-27T08:15:00.000Z" },
  { id: "task_3", organizationId: ORG_ID, inquiryId: "inq_5", title: "Secure outreach to Amara Osei via portal only", dueAt: "2026-12-01T09:00:00.000Z", assigneeId: "stf_alana", completed: false, priority: "high", createdAt: "2026-11-28T08:15:00.000Z" },
  { id: "task_4", organizationId: ORG_ID, inquiryId: "inq_8", title: "Send consultation info to Nadia Hassan", dueAt: "2026-11-30T17:00:00.000Z", assigneeId: "stf_priya", completed: true, priority: "low", createdAt: "2026-11-29T19:35:00.000Z" },
  { id: "task_5", organizationId: ORG_ID, inquiryId: "inq_4", title: "Confirm Trevor Nguyen consult and request valuation docs", dueAt: "2026-12-02T12:00:00.000Z", assigneeId: "stf_priya", completed: false, priority: "medium", createdAt: "2026-11-26T18:05:00.000Z" },
];

export const conversations: Conversation[] = [
  {
    id: "conv_1", organizationId: ORG_ID, visitorId: "vis_demo_1", channel: "web",
    category: "child-support", status: "resolved", consent: true, contactCaptured: true,
    createdAt: "2026-11-27T08:05:00.000Z", updatedAt: "2026-11-27T08:12:00.000Z",
    messages: [
      { id: "m1", conversationId: "conv_1", role: "receptionist", content: "Welcome to Sterling & Associates Family Law. I'm the firm's virtual receptionist. How can I help you today?", createdAt: "2026-11-27T08:05:00.000Z", quickReplies: ["Divorce", "Child custody", "Child support", "Something else"] },
      { id: "m2", conversationId: "conv_1", role: "visitor", content: "I think I need to update my child support", createdAt: "2026-11-27T08:06:00.000Z" },
      { id: "m3", conversationId: "conv_1", role: "receptionist", content: "I can help you get to the right team. This sounds like a Child Support question. Would you like to request a consultation?", createdAt: "2026-11-27T08:06:30.000Z", quickReplies: ["Yes, book a consultation", "I have another question"] },
      { id: "m4", conversationId: "conv_1", role: "visitor", content: "Yes please", createdAt: "2026-11-27T08:07:00.000Z" },
      { id: "m5", conversationId: "conv_1", role: "receptionist", content: "Great. I've captured your request. A member of our team will follow up. If you'd like, you can share your name and email so we can reach you — this is optional.", createdAt: "2026-11-27T08:07:30.000Z" },
      { id: "m6", conversationId: "conv_1", role: "visitor", content: "Rebecca Lin, rebecca.lin@example.com", createdAt: "2026-11-27T08:08:00.000Z" },
      { id: "m7", conversationId: "conv_1", role: "receptionist", content: "Thank you, Rebecca. Your inquiry has been recorded (ref SA-2026-1044). Our intake coordinator will be in touch. Is there anything else I can help with?", createdAt: "2026-11-27T08:12:00.000Z" },
    ],
  },
];

export const documents: DocumentRecord[] = [
  { id: "doc_1", organizationId: ORG_ID, clientId: "cli_1", name: "Jordan_Whitfield_Intake_Form.pdf", mimeType: "application/pdf", sizeBytes: 184320, uploadedBy: "Jordan Whitfield", uploadedAt: "2026-11-21T10:30:00.000Z", category: "Intake" },
  { id: "doc_2", organizationId: ORG_ID, clientId: "cli_1", name: "Marriage_Certificate.pdf", mimeType: "application/pdf", sizeBytes: 98304, uploadedBy: "Jordan Whitfield", uploadedAt: "2026-11-21T10:32:00.000Z", category: "Identity" },
  { id: "doc_3", organizationId: ORG_ID, clientId: "cli_4", name: "Business_Valuation_Draft.pdf", mimeType: "application/pdf", sizeBytes: 512000, uploadedBy: "Daniel Okafor", uploadedAt: "2026-11-27T14:00:00.000Z", category: "Financial" },
];

export const auditLogs: AuditLog[] = [
  { id: "log_1", organizationId: ORG_ID, actorId: "stf_priya", actorName: "Priya Nair", action: "inquiry.status_changed", targetType: "inquiry", targetId: "inq_1", createdAt: "2026-11-24T15:00:00.000Z", metadata: { from: "contacted", to: "consultation_scheduled" } },
  { id: "log_2", organizationId: ORG_ID, actorId: "stf_alana", actorName: "Alana Brooks", action: "inquiry.note_added", targetType: "inquiry", targetId: "inq_5", createdAt: "2026-11-28T08:10:00.000Z" },
  { id: "log_3", organizationId: ORG_ID, actorId: "usr_owner", actorName: "Victoria Sterling", action: "document.downloaded", targetType: "document", targetId: "doc_3", createdAt: "2026-11-27T14:30:00.000Z" },
];

export const organizationSettings: OrganizationSettings = {
  organizationId: ORG_ID,
  businessHours: [
    { day: "Monday", open: "09:00", close: "17:00", closed: false },
    { day: "Tuesday", open: "09:00", close: "17:00", closed: false },
    { day: "Wednesday", open: "09:00", close: "17:00", closed: false },
    { day: "Thursday", open: "09:00", close: "17:00", closed: false },
    { day: "Friday", open: "09:00", close: "15:00", closed: false },
    { day: "Saturday", open: "10:00", close: "13:00", closed: true },
    { day: "Sunday", open: "10:00", close: "13:00", closed: true },
  ],
  consultationDuration: 45,
  reminderHoursBefore: 24,
  aiEnabled: true,
  aiEscalationEmail: "intake@sterlingassociates.example",
  notifications: { email: true, sms: false, push: true },
  leadSources: ["website", "ai_receptionist", "phone", "referral", "walk_in"],
};

// Analytics: monthly inquiry volume (fictional)
export const monthlyInquiries = [
  { month: "Jun", inquiries: 18, conversions: 4 },
  { month: "Jul", inquiries: 22, conversions: 6 },
  { month: "Aug", inquiries: 19, conversions: 5 },
  { month: "Sep", inquiries: 27, conversions: 8 },
  { month: "Oct", inquiries: 31, conversions: 9 },
  { month: "Nov", inquiries: 34, conversions: 11 },
];

export const practiceAreaDistribution = [
  { name: "Divorce", value: 28 },
  { name: "Custody", value: 22 },
  { name: "Support", value: 18 },
  { name: "Property", value: 15 },
  { name: "Protective", value: 10 },
  { name: "Other", value: 7 },
];

export const leadSourceData = [
  { name: "Website", value: 38 },
  { name: "AI Receptionist", value: 24 },
  { name: "Referral", value: 18 },
  { name: "Phone", value: 12 },
  { name: "Walk-in", value: 8 },
];