export type ExerciseField = {
  id: string;
  label: string;
  placeholder: string;
  rows?: number;
};

export type TemplateItem = {
  id: string;
  title: string;
  description: string;
  content: string;
};

export type ModuleSection =
  | { type: "lead"; text: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export type CourseModule = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  duration: string;
  summary: string;
  outcome: string;
  sections: ModuleSection[];
  exercises: ExerciseField[];
  doneWhen: string[];
  templates: TemplateItem[];
  thenouNote?: string;
};

export const COURSE = {
  title: "The Quiet Tool",
  subtitle: "Build private clinical intelligence systems that stay subordinate to your judgment",
  founder: "nou hera",
  brand: "nouhera",
  cohort: "Founding Cohort",
  tagline: "A private studio for psychologists who want AI that drafts — while you decide.",
  thenouUrl: "https://thenou.app",
  thenouPrice: "£499",
  thenouPeriod: "12 months founding access",
  thenouStandard: "£750 / year after founding",
  courseAlone: "Complete method + templates",
  bundleNote: "Course + thenou founding place",
};

export const MODULES: CourseModule[] = [
  {
    id: "welcome",
    number: "00",
    title: "Welcome & Diagnostic",
    shortTitle: "Welcome",
    duration: "25 min",
    summary:
      "Begin gently. See where AI already sits in your work — and whether it is helping or quietly eroding your judgment.",
    outcome: "A clear map of your current AI use, and a personal intention for this course.",
    sections: [
      {
        type: "lead",
        text: "You do not need another course that teaches you to type faster into a chatbot. You need a quiet way to keep your clinical mind in charge.",
      },
      {
        type: "paragraph",
        text: "Welcome. This is The Quiet Tool — a private, practical course for psychologists and experienced practitioners who want AI systems that support clinical reasoning without taking it over.",
      },
      {
        type: "paragraph",
        text: "The tone here is calm and clear. No academic fog. No tech hype. Just careful craft you can use in real practice.",
      },
      {
        type: "heading",
        text: "What this course is",
      },
      {
        type: "list",
        items: [
          "A method for designing private clinical intelligence systems you own",
          "Templates you can copy into Claude, ChatGPT, or your own stack",
          "A path from reflection → frameworks → governance → a working desk",
          "Optional next step: thenou — a calm clinical workspace built on the same stance",
        ],
      },
      {
        type: "heading",
        text: "What this course is not",
      },
      {
        type: "list",
        items: [
          "Not therapy training or a clinical qualification",
          "Not a medical device",
          "Not permission to outsource diagnosis or crisis care to a model",
          "Not a hard sell. The course stands alone. thenou is optional.",
        ],
      },
      {
        type: "quote",
        text: "AI drafts. You decide. That is the whole stance.",
      },
      {
        type: "heading",
        text: "How to move through it",
      },
      {
        type: "paragraph",
        text: "Work at your own pace. Each module has short teaching, a guided exercise, and a “done when…” checklist. Your answers save on this device so you can return later.",
      },
      {
        type: "callout",
        title: "Founding cohort",
        text: "You are in the founding cohort of this course. The method is complete. Your notes and templates stay yours.",
      },
    ],
    exercises: [
      {
        id: "current-tools",
        label: "Which AI tools do you already use in practice (if any)?",
        placeholder: "e.g. notes drafts, research summaries, none yet…",
        rows: 3,
      },
      {
        id: "help-vs-hurt",
        label: "Where does AI currently help your judgment — and where might it erode it?",
        placeholder: "Be honest and kind to yourself. There is no wrong answer.",
        rows: 5,
      },
      {
        id: "intention",
        label: "What do you want to leave this course able to do?",
        placeholder: "One clear intention is enough.",
        rows: 3,
      },
    ],
    doneWhen: [
      "You can name how AI currently sits in your work",
      "You have one clear intention for the course",
      "You understand the stance: AI drafts, you decide",
    ],
    templates: [
      {
        id: "diagnostic-map",
        title: "AI judgment map",
        description: "A simple worksheet to revisit any time your tooling changes.",
        content: `THE QUIET TOOL — AI JUDGMENT MAP

Date:
Tools I currently use:

Tasks I hand to AI:

Where this helps my clinical judgment:

Where this might erode my judgment (offloading, false confidence, less rehearsal):

My non-negotiable for this season:

Stance reminder: AI drafts. I decide.`,
      },
    ],
  },
  {
    id: "erosion",
    number: "01",
    title: "Erosion vs Sovereignty",
    shortTitle: "Sovereignty",
    duration: "40 min",
    summary:
      "Understand how AI can quietly deskill clinical judgment — and name the principles that keep you sovereign.",
    outcome: "Your personal non-negotiables for any AI use in practice.",
    sections: [
      {
        type: "lead",
        text: "The danger is rarely a dramatic takeover. It is the slow loss of rehearsal — the quiet places where you stop practicing the hard thinking.",
      },
      {
        type: "heading",
        text: "What erosion looks like",
      },
      {
        type: "paragraph",
        text: "When a model drafts the hard parts for you every time, something subtle shifts. Fluency rises faster than understanding. You may feel more confident while practicing less of the judgment that made you skilled.",
      },
      {
        type: "list",
        items: [
          "Cognitive offloading — the mind stops generating what the tool always produces",
          "Metacognitive illusion — confidence climbs without matching depth",
          "Attachment drift — always-available agents can become a first reach in distress (for clients and sometimes for clinicians under load)",
          "Provisionality failure — draft language starts to feel like decision language",
        ],
      },
      {
        type: "heading",
        text: "What sovereignty means here",
      },
      {
        type: "paragraph",
        text: "Sovereignty is not rejecting tools. It is designing systems where every AI output stays provisional until you own it. The clinician remains responsible. The tool remains subordinate.",
      },
      {
        type: "quote",
        text: "Use AI to remove drudgery — not to replace the difficult practice that builds judgment.",
      },
      {
        type: "heading",
        text: "Your non-negotiables",
      },
      {
        type: "paragraph",
        text: "Before you build anything, decide what must never be automated away. These become the constitution of your private system.",
      },
      {
        type: "callout",
        title: "Keep it simple",
        text: "Five to seven principles is enough. If a tool cannot honour them, it does not enter your practice.",
      },
    ],
    exercises: [
      {
        id: "erosion-signs",
        label: "Where have you already felt AI making work smoother but judgment thinner?",
        placeholder: "Even small examples count.",
        rows: 4,
      },
      {
        id: "non-negotiables",
        label: "Write 5–7 non-negotiables for AI in your practice.",
        placeholder:
          "e.g. No AI output becomes clinical content without my edit and signature language…",
        rows: 8,
      },
      {
        id: "refuse-list",
        label: "What will you never hand to AI?",
        placeholder: "Crisis decisions, final formulation ownership, etc.",
        rows: 4,
      },
    ],
    doneWhen: [
      "You can explain erosion in plain language",
      "You have written your non-negotiables",
      "You know what AI must never own",
    ],
    templates: [
      {
        id: "sovereignty-charter",
        title: "Sovereignty charter",
        description: "Pin this at the top of any system prompt or workspace.",
        content: `THE QUIET TOOL — SOVEREIGNTY CHARTER

Role of AI: draft support only. Provisional. Subordinate.
Role of clinician: full responsibility for all clinical decisions and final content.

Non-negotiables:
1.
2.
3.
4.
5.

Never automate:
-

Labelling rule: every AI draft is marked PROVISIONAL until I revise and own it.
If an output cannot be labelled provisional, I do not use it.`,
      },
    ],
  },
  {
    id: "frameworks",
    number: "02",
    title: "Framework Mapping",
    shortTitle: "Frameworks",
    duration: "50 min",
    summary:
      "Turn the models you already trust — Schema, IFS, Jungian, 5P, attachment — into reliable scaffolds, not vague prompts.",
    outcome: "A multi-theoretical scaffold library that stays provisional by design.",
    sections: [
      {
        type: "lead",
        text: "Good clinical systems do not start with clever prompts. They start with the frameworks you already use when you think clearly.",
      },
      {
        type: "heading",
        text: "From vibe prompts to scaffolds",
      },
      {
        type: "paragraph",
        text: "A vibe prompt asks the model to “think like a psychologist.” A scaffold asks it to organise material through a structure you define — 5P, Schema modes, IFS parts, attachment patterns — and to leave gaps where only you can decide.",
      },
      {
        type: "list",
        items: [
          "Name the framework in plain words",
          "List the slots the framework needs (e.g. presenting issue, predisposing, precipitating…)",
          "Tell the model what it may draft and what it must leave blank for you",
          "Require provisional language and uncertainty notes",
        ],
      },
      {
        type: "heading",
        text: "Multi-theoretical without mess",
      },
      {
        type: "paragraph",
        text: "You do not need every model at once. Choose two or three you actually use. Map each into a short scaffold card. Later you can layer them.",
      },
      {
        type: "quote",
        text: "The model organises. You formulate. Structure is not the same as clinical knowing.",
      },
      {
        type: "callout",
        title: "Practical tip",
        text: "Write scaffolds as reusable cards. Paste them above client material. Keep identifiable data out of public tools.",
      },
    ],
    exercises: [
      {
        id: "primary-frameworks",
        label: "Which 2–3 frameworks do you actually use most?",
        placeholder: "e.g. Schema + IFS; 5P + attachment; CBT + trauma-informed…",
        rows: 3,
      },
      {
        id: "scaffold-one",
        label: "Draft one scaffold card for your primary framework (slots + what AI may draft).",
        placeholder: "Framework name → slots → AI may draft → I must own…",
        rows: 10,
      },
      {
        id: "uncertainty",
        label: "How will your scaffolds ask for uncertainty and missing information?",
        placeholder: "e.g. Always list unknowns and competing hypotheses…",
        rows: 4,
      },
    ],
    doneWhen: [
      "You named your core frameworks",
      "You drafted at least one scaffold card",
      "Uncertainty is built into the design",
    ],
    templates: [
      {
        id: "5p-scaffold",
        title: "5P provisional scaffold",
        description: "A clean starter structure for formulation support.",
        content: `PROVISIONAL 5P SCAFFOLD — clinician owns all final decisions

Instructions for AI:
- Organise the material into 5P only.
- Use provisional language (“possible”, “to be confirmed”).
- List unknowns and competing hypotheses at the end.
- Do not diagnose. Do not recommend crisis actions.
- Mark the entire output: PROVISIONAL DRAFT — CLINICIAN REVIEW REQUIRED.

Presenting:
Predisposing:
Precipitating:
Perpetuating:
Protective:

Unknowns / missing information:
Competing hypotheses:
What only the clinician can decide:`,
      },
      {
        id: "schema-ifs-card",
        title: "Schema + IFS dual card",
        description: "Optional dual lens without collapsing the person.",
        content: `PROVISIONAL DUAL LENS — Schema modes + IFS parts
AI drafts structure only. Clinician owns meaning.

Schema modes suggested by material (provisional):
- 
Triggers / coping styles noted:
-

IFS parts language (provisional, non-literal ownership):
- Protectors that may be present:
- Exiles possibly implied (with caution):
- Self-energy markers if any:

Do not reify. Keep language tentative.
End with: What would change this picture if wrong?`,
      },
    ],
  },
  {
    id: "governance",
    number: "03",
    title: "Governance Layer",
    shortTitle: "Governance",
    duration: "45 min",
    summary:
      "Build the rules that keep outputs provisional, data bounded, and responsibility clear — especially in UK/EU practice.",
    outcome: "A governance checklist and client-facing transparency language you can actually use.",
    sections: [
      {
        type: "lead",
        text: "Beautiful systems without rules become risky systems. Governance is how care stays care.",
      },
      {
        type: "heading",
        text: "What governance covers here",
      },
      {
        type: "list",
        items: [
          "Provisional labelling of every AI draft",
          "What data never leaves your controlled environment",
          "How you version and refuse outputs",
          "How you talk with clients about tools (plain and honest)",
          "Professional responsibility that cannot be delegated",
        ],
      },
      {
        type: "heading",
        text: "UK/EU-minded practice notes",
      },
      {
        type: "paragraph",
        text: "You remain responsible for clinical content. Treat AI as support infrastructure, not a clinical authority. Prefer tools and workflows that minimise identifiable data exposure. When in doubt, de-identify, minimise, or keep processing local to systems you control.",
      },
      {
        type: "paragraph",
        text: "This course is not legal advice. Use it as a practical craft layer alongside your professional standards, HCPC/BPS guidance, and organisational policy.",
      },
      {
        type: "quote",
        text: "If you cannot explain the tool simply to a client, you are not ready to use it with them.",
      },
      {
        type: "callout",
        title: "Refusal is a feature",
        text: "Teach your system when to stop: crisis indicators, insufficient data, requests for diagnosis, or anything outside its lane.",
      },
    ],
    exercises: [
      {
        id: "data-boundary",
        label: "What client information will never go into a general-purpose AI tool?",
        placeholder: "Names, contact details, rare identifiers, full session recordings…",
        rows: 4,
      },
      {
        id: "labelling-rule",
        label: "Write your labelling rule for AI drafts (one short paragraph).",
        placeholder: "Every draft must include…",
        rows: 4,
      },
      {
        id: "client-language",
        label: "Draft 3–5 sentences of client transparency language (optional use).",
        placeholder: "Warm, plain, non-defensive…",
        rows: 6,
      },
    ],
    doneWhen: [
      "Data boundaries are written down",
      "Labelling and refusal rules are clear",
      "You have client-facing language ready",
    ],
    templates: [
      {
        id: "governance-checklist",
        title: "Governance checklist",
        description: "Run before adopting any new AI workflow.",
        content: `GOVERNANCE CHECKLIST

1. Purpose of the tool is clear and limited
2. Output is always labelled PROVISIONAL
3. Clinician remains responsible for final content
4. Identifiable data handling is defined
5. Refusal rules exist (crisis / diagnosis / out of scope)
6. Client transparency language is ready if needed
7. Audit: I can show what was drafted vs what I owned
8. Exit plan: I can stop using the tool without collapsing workflow

Approved for my practice? Yes / No / Only with changes:
Changes required:`,
      },
      {
        id: "client-transparency",
        title: "Client transparency sample",
        description: "Adapt freely to your voice and setting.",
        content: `I sometimes use carefully designed digital tools to help me organise clinical thinking and documentation. These tools draft material for me to review. They do not make decisions, diagnoses, or treatment choices. I remain fully responsible for your care. I do not put unnecessary personal details into general tools, and I treat every draft as provisional until I have reviewed and owned it. You are welcome to ask me how this works in our work together.`,
      },
    ],
  },
  {
    id: "desk",
    number: "04",
    title: "The Desk Itself",
    shortTitle: "The Desk",
    duration: "45 min",
    summary:
      "Design a calm workspace. Interface is not decoration — it is clinical stance made visible.",
    outcome: "A clear design for your personal reasoning desk (build-your-own and/or thenou path).",
    sections: [
      {
        type: "lead",
        text: "A clinical desk should feel quiet. Not clever. Not loud. Quiet enough that your thinking can stay in the room.",
      },
      {
        type: "heading",
        text: "Interface as stance",
      },
      {
        type: "paragraph",
        text: "If a tool performs intelligence — flashy, chatty, always-on — it pulls you into conversation with the machine. If a tool is calm, sparse, and provisional, it supports conversation with the work.",
      },
      {
        type: "list",
        items: [
          "Fewer surfaces, clearer hierarchy",
          "Drafts visually marked as unfinished",
          "Space for your override notes",
          "No fake empathy chrome",
          "Fast path from capture → structure → review → export",
        ],
      },
      {
        type: "heading",
        text: "Two honest paths",
      },
      {
        type: "paragraph",
        text: "Path A — Build a lightweight personal desk with tools you already have (Projects, structured files, custom instructions, simple notes apps). Path B — Use thenou, a private clinical reasoning desk designed for registered psychologists with multi-theoretical formulation support, measures, and clinician-owned exports.",
      },
      {
        type: "paragraph",
        text: "Both paths share the same philosophy. The course does not require thenou. thenou exists for people who want the production workspace already built with care.",
      },
      {
        type: "quote",
        text: "The best clinical tool is almost invisible — until you need structure, then it is exact.",
      },
      {
        type: "callout",
        title: "thenou, gently",
        text: "thenou is invite-style founding access for registered psychologists. Clinical reasoning support only — not diagnosis, therapy, or crisis care. You stay responsible.",
      },
    ],
    exercises: [
      {
        id: "desk-musts",
        label: "What must your desk include in the first version (only the essentials)?",
        placeholder: "Capture, formulation scaffold, provisional banner, export…",
        rows: 4,
      },
      {
        id: "desk-forbiddens",
        label: "What must your desk never do or look like?",
        placeholder: "Chatbot personality, auto-diagnosis, dark patterns…",
        rows: 4,
      },
      {
        id: "path-choice",
        label: "For the next 30 days, which path will you take — personal build, thenou, or hybrid?",
        placeholder: "Be specific about tools and first setup step.",
        rows: 5,
      },
    ],
    doneWhen: [
      "You defined essentials and forbidden patterns",
      "You chose a path for the next 30 days",
      "Your desk design matches the sovereignty charter",
    ],
    templates: [
      {
        id: "desk-spec",
        title: "Personal desk one-pager",
        description: "A mini product brief for your own system.",
        content: `PERSONAL CLINICAL DESK — ONE PAGER

Purpose:
Users: me (clinician only)
Stance: provisional drafts; clinician owns finals

Core flows:
1. Capture
2. Structure through scaffolds
3. Review / override
4. Export with credentials + provisional labelling

Must include:
-
Must never:
-

Tools for v1:
Success in 30 days looks like:`,
      },
    ],
    thenouNote:
      "If you want the calm production workspace already built, explore thenou founding access after this module — or continue building your own. Both honour the same stance.",
  },
  {
    id: "ship",
    number: "05",
    title: "Ship & Maintain",
    shortTitle: "Ship",
    duration: "55 min",
    summary:
      "Ship one lightweight system you own — and set a 30-day protocol so it stays subordinate over time.",
    outcome: "A working private tool plus a maintenance rhythm.",
    sections: [
      {
        type: "lead",
        text: "A course that ends in notes is incomplete. This module ends when something real is running in your practice.",
      },
      {
        type: "heading",
        text: "What “ship” means here",
      },
      {
        type: "paragraph",
        text: "Not a startup launch. A quiet deploy: one system you can open tomorrow that supports formulation, documentation structure, or longitudinal notes — with your governance intact.",
      },
      {
        type: "list",
        items: [
          "Assemble your charter + scaffolds + governance",
          "Configure the workspace (personal tools or thenou)",
          "Run one complete loop on de-identified practice material",
          "Write your 30-day maintenance protocol",
          "Schedule a review date to check for deskilling drift",
        ],
      },
      {
        type: "heading",
        text: "Maintenance is part of clinical hygiene",
      },
      {
        type: "paragraph",
        text: "Tools drift. Your use drifts. Every month, ask: Am I still rehearsing judgment? Are drafts still provisional? Has anything become automatic that should not be?",
      },
      {
        type: "quote",
        text: "Ship something small and honest. Then keep it quiet and useful.",
      },
      {
        type: "callout",
        title: "Capstone options",
        text: "Option 1: Personal prototype. Option 2: thenou as your production desk. Option 3: Hybrid — personal scaffolds inside thenou’s workspace philosophy.",
      },
    ],
    exercises: [
      {
        id: "what-shipped",
        label: "Describe the system you are shipping (or just shipped).",
        placeholder: "Name, tools, what it does, what it refuses…",
        rows: 5,
      },
      {
        id: "first-loop",
        label: "Write the steps of one complete loop you will run this week.",
        placeholder: "1. Capture… 2. Scaffold… 3. Review…",
        rows: 6,
      },
      {
        id: "maintain-30",
        label: "30-day protocol: weekly checks and one monthly review question set.",
        placeholder: "Weekly: … Monthly: …",
        rows: 6,
      },
    ],
    doneWhen: [
      "You can describe a real system in use",
      "You have a first-loop plan this week",
      "You have a 30-day maintenance protocol",
    ],
    templates: [
      {
        id: "30-day-protocol",
        title: "30-day maintenance protocol",
        description: "Keep the system subordinate on purpose.",
        content: `30-DAY QUIET TOOL PROTOCOL

Week 1: Set up + one de-identified full loop
Week 2: Use on real workflow with strict provisional labelling
Week 3: Trim anything noisy or unused
Week 4: Review deskilling risk

Weekly check (10 min):
- Did I own every final output?
- Did I rehearse hard thinking, or only accept drafts?
- Any data boundary slips?

Monthly review:
- What should be removed?
- What should stay slow on purpose?
- Still aligned with sovereignty charter?

Review date:`,
      },
      {
        id: "capstone-record",
        title: "Capstone record",
        description: "Your completion artefact.",
        content: `CAPSTONE RECORD — THE QUIET TOOL

Clinician:
Date:
System name:
Path: personal / thenou / hybrid

What it supports:
Governance rules active:
Frameworks scaffolded:
What success looks like at 30 days:

Declaration: AI drafts. I decide.`,
      },
    ],
    thenouNote:
      "Ready for a production desk? Founding places for thenou are limited on purpose. The course is complete either way.",
  },
];

export const RESOURCES = [
  {
    id: "stance",
    title: "The stance in one page",
    body: "AI drafts. You decide. Every output is provisional until you own it. The tool is subordinate. Clinical responsibility is not shared with a model.",
  },
  {
    id: "when-to-stop",
    title: "When to stop using AI",
    body: "Crisis risk, unclear consent context, insufficient information, pressure to automate judgment, or any moment the tool feels more fluent than true.",
  },
  {
    id: "privacy",
    title: "Privacy minimums",
    body: "Minimise identifiers. Prefer de-identified material in general tools. Know where data goes. Prefer systems that do not train on your clinical content.",
  },
  {
    id: "thenou",
    title: "thenou in one breath",
    body: "A private clinical reasoning desk for registered psychologists: multi-theoretical formulation support, measures, export discipline. Not diagnosis. Not therapy. Not crisis care. You remain responsible.",
  },
];

export const GLOSSARY = [
  {
    term: "Provisional",
    def: "Draft status. Useful for thinking, not yet owned as clinical content.",
  },
  {
    term: "Sovereignty",
    def: "You keep final authority and responsibility over clinical judgment and outputs.",
  },
  {
    term: "Scaffold",
    def: "A structured template that organises material through a framework you define.",
  },
  {
    term: "Deskilling / erosion",
    def: "The gradual loss of practiced judgment when tools replace the hard cognitive work.",
  },
  {
    term: "Subordinate intelligence",
    def: "AI that supports structure and drafting while remaining under clinician control.",
  },
  {
    term: "Governance",
    def: "The rules for data, labelling, refusal, transparency, and responsibility.",
  },
];

export function getModule(id: string) {
  return MODULES.find((m) => m.id === id);
}

export function getModuleIndex(id: string) {
  return MODULES.findIndex((m) => m.id === id);
}

export function getNextModule(id: string) {
  const i = getModuleIndex(id);
  return i >= 0 && i < MODULES.length - 1 ? MODULES[i + 1] : null;
}

export function getPrevModule(id: string) {
  const i = getModuleIndex(id);
  return i > 0 ? MODULES[i - 1] : null;
}
