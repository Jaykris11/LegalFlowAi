// ============================================================
// LegalFlow AI — Receptionist Engine (provider-independent)
// Scripted demo mode. No external API. Deterministic & testable.
// ============================================================

import type { PracticeAreaSlug } from "@/lib/types";

export type ReceptionistStep =
  | "start"
  | "category"
  | "contact"
  | "confirm"
  | "done"
  | "escalated";

export interface ReceptionistContext {
  step: ReceptionistStep;
  category?: PracticeAreaSlug | "general";
  name?: string;
  email?: string;
  phone?: string;
  consent?: boolean;
}

export interface ReceptionistReply {
  content: string;
  quickReplies?: string[];
  nextStep: ReceptionistStep;
  patch?: Partial<ReceptionistContext>;
  action?: "create_inquiry" | "escalate" | "offer_booking";
}

const SAFETY =
  "I'm not a lawyer and can't provide legal advice, but I can help you connect with our team.";

const DV_RESPONSE =
  "Your safety comes first. If you are in immediate danger, please call 911. You can also reach the National Domestic Violence Hotline at 1-800-799-7233 (available 24/7). I will connect you with a member of our team who can help with protective orders. Please note: I will not send automated messages to you. If it is safe to do so, you can share a callback number — otherwise a team member will reach out only through the method you choose.";

const CATEGORY_MAP: { match: RegExp; slug: PracticeAreaSlug; label: string }[] = [
  { match: /divorc|separat|split/i, slug: "divorce-separation", label: "Divorce & Separation" },
  { match: /custody|parenting time|visitation/i, slug: "child-custody", label: "Child Custody" },
  { match: /child support|support for (my )?kid/i, slug: "child-support", label: "Child Support" },
  { match: /spousal|alimony|maintenance/i, slug: "spousal-support", label: "Spousal Support" },
  { match: /property|asset|house|retirement|business|debt/i, slug: "property-division", label: "Property Division" },
  { match: /parenting plan|holiday|schedule|arrangement/i, slug: "parenting-arrangements", label: "Parenting Arrangements" },
  { match: /domestic|violence|abuse|protective|restraining|danger|hit|threat/i, slug: "domestic-violence", label: "Domestic Violence & Protective Orders" },
];

function detectCategory(text: string): { slug: PracticeAreaSlug | "general"; label: string } {
  for (const c of CATEGORY_MAP) {
    if (c.match.test(text)) return { slug: c.slug, label: c.label };
  }
  return { slug: "general", label: "General Inquiry" };
}

function isDV(text: string) {
  return /domestic|violence|violent|abus\w|protective|restraining|danger|hit me|threat|scared|unsafe|hurt|harm|afraid|shut up|lock me up/i.test(
    text,
  );
}

function wantsAdvice(text: string) {
  return /what should i do|legal advice|will i win|can i get|do i have a case|should i sign|is it legal|what are my rights|guarantee/i.test(
    text,
  );
}

const GREETING =
  "Welcome to Sterling & Associates Family Law. I'm the firm's virtual receptionist — I can help you find the right service and request a consultation. How can I help you today?";

export function startConversation(): ReceptionistReply {
  return {
    content: GREETING,
    quickReplies: [
      "Divorce or separation",
      "Child custody",
      "Child or spousal support",
      "Property division",
      "Safety / protective order",
      "Something else",
    ],
    nextStep: "category",
  };
}

export function decide(
  userText: string,
  ctx: ReceptionistContext,
): ReceptionistReply {
  const text = userText.trim();

  // Safety first — DV always escalates with care.
  if (isDV(text)) {
    return {
      content: DV_RESPONSE,
      quickReplies: ["I'm safe to share a callback number", "Please have someone contact me"],
      nextStep: "escalated",
      patch: { category: "domestic-violence" },
      action: "escalate",
    };
  }

  switch (ctx.step) {
    case "start":
    case "category": {
      // If they ask for advice, deflect safely but still categorize.
      const cat = detectCategory(text);

      if (wantsAdvice(text) && cat.slug === "general") {
        return {
          content: `${SAFETY} To point you in the right direction, which of these best describes what you need help with?`,
          quickReplies: [
            "Divorce or separation",
            "Child custody",
            "Child or spousal support",
            "Property division",
            "Something else",
          ],
          nextStep: "category",
        };
      }

      if (cat.slug !== "general") {
        return {
          content: `Thank you — it sounds like you're looking for help with ${cat.label}. ${SAFETY} Would you like me to arrange a consultation with our ${cat.label} team?`,
          quickReplies: ["Yes, book a consultation", "I have another question"],
          nextStep: "contact",
          patch: { category: cat.slug },
          action: "offer_booking",
        };
      }

      // General / unclear
      if (/book|consult|appointment|schedule|call|contact|reach/i.test(text)) {
        return {
          content: `I'd be glad to help you request a consultation. ${SAFETY} May I have your name and the best way to reach you?`,
          quickReplies: [],
          nextStep: "contact",
          patch: { category: "general" },
        };
      }

      if (/price|cost|fee|how much|payment|retainer/i.test(text)) {
        return {
          content:
            "Consultation fees and retainers depend on the specifics of your matter. I can't quote fees, but a member of our team can discuss this with you during a consultation. Would you like me to arrange one?",
          quickReplies: ["Yes, book a consultation", "I have another question"],
          nextStep: "contact",
          patch: { category: "general" },
        };
      }

      if (/hour|open|close|location|address|where|parking/i.test(text)) {
        return {
          content:
            "Our office is located at 1200 Montgomery Street, Suite 400, San Francisco, CA 94133. We're generally open Monday–Friday, 9am–5pm, with early close on Fridays. Would you like to request a consultation?",
          quickReplies: ["Yes, book a consultation", "I have another question"],
          nextStep: "contact",
          patch: { category: "general" },
        };
      }

      return {
        content:
          "I want to make sure I connect you correctly. Which of these best describes what you need help with?",
        quickReplies: [
          "Divorce or separation",
          "Child custody",
          "Child or spousal support",
          "Property division",
          "Safety / protective order",
          "Something else",
        ],
        nextStep: "category",
      };
    }

    case "contact": {
      // Collect name + contact with explicit consent.
      const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
      const phoneMatch = text.match(/\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);

      if (emailMatch || phoneMatch) {
        return {
          content:
            "Thank you. Before I record your details, please confirm: may we contact you about your inquiry? Your information will only be used to respond to your request.",
          quickReplies: ["Yes, you may contact me", "No, please don't contact me"],
          nextStep: "confirm",
          patch: {
            email: emailMatch?.[0],
            phone: phoneMatch?.[0],
          },
        };
      }

      // Try to capture a name if no contact yet
      if (!ctx.email && !ctx.phone && text.length > 1 && text.split(" ").length <= 4) {
        return {
          content:
            "Thank you. Could you also share the best email or phone number to reach you? (Optional — you can also just request a callback.)",
          quickReplies: [],
          nextStep: "contact",
          patch: { name: text },
        };
      }

      return {
        content:
          "No problem — you can still request a consultation and our team will follow up. Would you like me to submit your request now?",
        quickReplies: ["Yes, submit my request", "I have another question"],
        nextStep: "confirm",
      };
    }

    case "confirm": {
      if (/no|don't|do not|please don't/i.test(text)) {
        return {
          content:
            "Understood — I won't record your contact details or send any messages. Is there anything else I can help you with?",
          quickReplies: ["I have another question", "That's all, thank you"],
          nextStep: "done",
          patch: { consent: false },
        };
      }
      return {
        content:
          "Perfect — I've recorded your request and our intake coordinator will follow up with you. A member of our team will be in touch. Is there anything else I can help with?",
        quickReplies: ["That's all, thank you", "I have another question"],
        nextStep: "done",
        patch: { consent: true },
        action: "create_inquiry",
      };
    }

    case "escalated": {
      if (/safe|callback|contact/i.test(text)) {
        return {
          content:
            "Thank you for letting me know. A member of our team will reach out using the method you've indicated. Please stay safe. Is there anything else?",
          quickReplies: ["That's all, thank you"],
          nextStep: "done",
          action: "create_inquiry",
          patch: { consent: true },
        };
      }
      return {
        content:
          "I've flagged this for a member of our team to follow up with care. If you're in immediate danger, please call 911. Is there anything else I can help with?",
        quickReplies: ["That's all, thank you"],
        nextStep: "done",
      };
    }

    case "done":
    default: {
      if (/thank|that's all|no|nothing/i.test(text)) {
        return {
          content:
            "Thank you for contacting Sterling & Associates Family Law. We appreciate you reaching out, and a member of our team will be in touch. Take care.",
          quickReplies: [],
          nextStep: "done",
        };
      }
      return {
        content:
          "Is there anything else I can help you with? I can help you request a consultation or answer general questions about the firm.",
        quickReplies: ["Book a consultation", "I have another question", "That's all, thank you"],
        nextStep: "category",
      };
    }
  }
}

export function categoryLabel(slug?: PracticeAreaSlug | "general") {
  if (!slug) return "General Inquiry";
  const found = CATEGORY_MAP.find((c) => c.slug === slug);
  return found?.label ?? "General Inquiry";
}