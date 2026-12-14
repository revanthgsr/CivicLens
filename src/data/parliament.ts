import type { InstitutionPhotoKey } from "./media";

export interface ChamberComparison {
  id: "lok-sabha" | "rajya-sabha";
  name: string;
  englishName: string;
  theme: string;
  seats: string;
  currentStrength: string;
  electedHow: string;
  termLength: string;
  canDissolve: string;
  presidingOfficer: string;
  specialPowers: string[];
  photoKey: InstitutionPhotoKey;
}

export const PARLIAMENT_CHAMBERS: ChamberComparison[] = [
  {
    id: "lok-sabha",
    name: "Lok Sabha",
    englishName: "House of the People (Lower House)",
    theme: "National Bird — Peacock theme (Green carpet)",
    seats: "888 seats in the new chamber (expanded for future needs)",
    currentStrength: "543 elected seats (from constituencies across India)",
    electedHow: "Directly elected by Indian citizens (18+) via General Elections",
    termLength: "5 years (unless dissolved earlier)",
    canDissolve: "Yes — if the ruling government loses a majority, fresh elections are called.",
    presidingOfficer: "Speaker of the Lok Sabha (elected from among MPs)",
    specialPowers: [
      "Only Lok Sabha can vote out the Prime Minister & Council of Ministers (No-Confidence Motion).",
      "Money Bills (taxes, budgets, government spending) can ONLY be introduced here; Rajya Sabha can only suggest changes.",
      "Because MPs represent the people directly, Lok Sabha has the decisive voice in a Joint Sitting.",
    ],
    photoKey: "lokSabhaChamber",
  },
  {
    id: "rajya-sabha",
    name: "Rajya Sabha",
    englishName: "Council of States (Upper House)",
    theme: "National Flower — Lotus theme (Red carpet)",
    seats: "384 seats in the new chamber",
    currentStrength: "Up to 250 members (currently 245: 233 from States/UTs + 12 nominated by President)",
    electedHow:
      "Indirectly elected by each State's MLAs (so States have a voice in national laws) + 12 experts nominated from arts, science, literature & social service.",
    termLength: "Permanent House — never dissolved; each member serves 6 years (1/3rd retire every 2 years).",
    canDissolve: "No — provides institutional continuity even when Lok Sabha is dissolved.",
    presidingOfficer: "Chairperson (who is the Vice-President of India)",
    specialPowers: [
      "Protects Federalism: can authorize Parliament to make a temporary law on a State List subject in national interest (Article 249).",
      "Can authorize creating new All-India Services like IAS/IPS (Article 312).",
      "Must approve Constitutional Amendments with a special majority alongside Lok Sabha (no Joint Sitting allowed for amending the Constitution).",
    ],
    photoKey: "rajyaSabhaChamber",
  },
];

export interface RepresentativeRole {
  role: string;
  fullForm: string;
  whereTheySit: string;
  electedBy: string;
  whatTheyControl: string;
  whatTheyDoNotControl: string;
  example: string;
}

export const REPRESENTATIVE_COMPARISON: RepresentativeRole[] = [
  {
    role: "MP",
    fullForm: "Member of Parliament",
    whereTheySit: "New Parliament Building, New Delhi (Lok Sabha or Rajya Sabha)",
    electedBy:
      "Lok Sabha MP: Citizens of a parliamentary constituency (~15–25 lakh voters). Rajya Sabha MP: Elected MLAs of a State.",
    whatTheyControl:
      "National laws (Defence, Railways, Telecom, Income Tax, Criminal Codes), Union Budget, questioning Central Ministers, and MPLADS local area funds.",
    whatTheyDoNotControl:
      "Local municipal garbage trucks, State police postings, or city water taps.",
    example: "Debates the Digital Personal Data Protection Bill or asks the Railway Minister about train safety.",
  },
  {
    role: "MLA",
    fullForm: "Member of Legislative Assembly",
    whereTheySit: "State Vidhan Sabha in your State Capital (e.g., Vidhana Soudha in Bengaluru)",
    electedBy: "Citizens of an Assembly constituency within that State",
    whatTheyControl:
      "State laws (State Police, public health, state highways, agriculture, land revenue, state taxes) and choosing the Chief Minister.",
    whatTheyDoNotControl:
      "National defence, foreign policy, RBI rules, or passports.",
    example: "Debates State education budgets, State rent laws, or questions the State Home Minister on policing.",
  },
  {
    role: "Corporator / Sarpanch",
    fullForm: "Municipal Councillor (Urban) / Gram Panchayat Head (Rural)",
    whereTheySit: "City Municipal Corporation / Town Council / Village Gram Sabha",
    electedBy: "Voters of a small neighbourhood Ward or Village",
    whatTheyControl:
      "Neighbourhood roads, streetlights, garbage collection, local parks, drainage, birth/death certificates, and local markets.",
    whatTheyDoNotControl:
      "Passing Central or State criminal laws or running courts.",
    example: "Approves ward-level road repairs, water pipeline maintenance, and local sanitation.",
  },
];

export interface BillStage {
  step: number;
  phase: "Before Parliament" | "Inside Parliament" | "Becoming Law" | "In Action";
  title: string;
  shortLabel: string;
  whoActs: string;
  plainSummary: string;
  whyItMatters: string;
}

export const BILL_TO_LAW_STEPS: BillStage[] = [
  {
    step: 1,
    phase: "Before Parliament",
    title: "1. Policy Idea & Public Consultation",
    shortLabel: "Drafting",
    whoActs: "Union Ministry + Civil Servants (or a Private Member MP)",
    plainSummary:
      "A Ministry identifies a problem and drafts a proposed law called a 'Bill'. Often, the draft is uploaded online for citizens to submit comments before it reaches Parliament.",
    whyItMatters: "Citizens can actually read and comment on draft laws early on portals like Civis.",
  },
  {
    step: 2,
    phase: "Inside Parliament",
    title: "2. First Reading (Introduction)",
    shortLabel: "Introduction",
    whoActs: "Minister introduces the Bill in Lok Sabha or Rajya Sabha",
    plainSummary:
      "With the Speaker/Chairperson's permission, the Bill is formally introduced and published in the Gazette so every MP and citizen can read its exact text.",
    whyItMatters: "Note: 'Money Bills' (pure tax/spending bills) can only start in the Lok Sabha.",
  },
  {
    step: 3,
    phase: "Inside Parliament",
    title: "3. Parliamentary Committee Scrutiny",
    shortLabel: "Committee Review",
    whoActs: "Standing or Select Committee (MPs across all parties)",
    plainSummary:
      "Many major Bills go to a smaller cross-party Committee behind closed doors. Experts, citizens, and industry bodies testify line-by-line and suggest improvements.",
    whyItMatters: "Often where the sharpest, non-partisan technical fixes happen.",
  },
  {
    step: 4,
    phase: "Inside Parliament",
    title: "4. Second Reading (Debate & Clause-by-Clause Vote)",
    shortLabel: "Debate",
    whoActs: "All MPs in that House",
    plainSummary:
      "MPs debate the core principles of the Bill, propose amendments to specific clauses, and vote on each section.",
    whyItMatters: "This is what you see live on Sansad TV—speeches, arguments, and amendments.",
  },
  {
    step: 5,
    phase: "Inside Parliament",
    title: "5. Third Reading & Passage in Second House",
    shortLabel: "Both Houses Pass",
    whoActs: "Lok Sabha AND Rajya Sabha",
    plainSummary:
      "After the first House passes the Bill, it goes to the other House and repeats the debate-and-vote process. If both Houses disagree on an ordinary Bill, a Joint Sitting can break the deadlock.",
    whyItMatters: "Ensures both directly elected MPs and States' representatives agree.",
  },
  {
    step: 6,
    phase: "Becoming Law",
    title: "6. Presidential Assent",
    shortLabel: "President Signs",
    whoActs: "President of India",
    plainSummary:
      "Once both Houses pass the Bill, it goes to Rashtrapati Bhavan. Under Article 111, the President signs it (gives assent)—or for non-Money Bills may return it once for reconsideration.",
    whyItMatters: "Only after the President's signature does a 'Bill' officially become an 'Act'.",
  },
  {
    step: 7,
    phase: "Becoming Law",
    title: "7. e-Gazette Publication & Executive Rules",
    shortLabel: "e-Gazette & Rules",
    whoActs: "Union Ministry via eGazette.gov.in",
    plainSummary:
      "An Act doesn't always apply the same day it's signed. The Government publishes the Act in the Official Gazette, notifies the start date, and writes detailed practical Rules.",
    whyItMatters: "Citizens and courts check eGazette to know the exact date a law came into force.",
  },
  {
    step: 8,
    phase: "In Action",
    title: "8. Judicial Review (Court Check)",
    shortLabel: "Court Check",
    whoActs: "High Courts & Supreme Court of India",
    plainSummary:
      "Once the law is live, any affected citizen can challenge it in court. If the law violates Fundamental Rights or the Constitution, courts can strike it down.",
    whyItMatters: "Even Parliament cannot pass a law that breaks the Constitution.",
  },
];

export interface ParliamentaryActivity {
  name: string;
  timing: string;
  whatHappens: string;
  whyWatch: string;
}

export const PARLIAMENT_ACTIVITIES: ParliamentaryActivity[] = [
  {
    name: "Question Hour",
    timing: "Usually first hour of a sitting (11:00 AM – 12:00 PM)",
    whatHappens:
      "MPs ask Ministers direct questions about railway delays, exam leaks, prices, or foreign policy. Starred questions get spoken answers + follow-ups; Unstarred questions get written answers.",
    whyWatch: "The sharpest daily accountability check on Ministers—everything goes on permanent official record.",
  },
  {
    name: "Zero Hour",
    timing: "Immediately after Question Hour (~12:00 PM)",
    whatHappens:
      "An Indian parliamentary innovation where MPs raise urgent matters of public importance (like a flood, bridge collapse, or local crisis) with short prior notice.",
    whyWatch: "Fast, unscripted snapshots of urgent issues happening across India that week.",
  },
  {
    name: "Legislative Business (Bill Debates)",
    timing: "Afternoon session",
    whatHappens:
      "Ministers move Bills for consideration, opposition and treasury MPs debate pros and cons, and amendments are moved.",
    whyWatch: "Shows why a law is written the way it is—and what concerns opposition MPs raised.",
  },
  {
    name: "Voice Vote vs. Division Vote",
    timing: "End of a debate",
    whatHappens:
      "The Speaker/Chair asks MPs to say 'Ayes' or 'Noes' (Voice Vote). If any MP challenges the count, electronic voting machines on each desk record exact individual votes (Division).",
    whyWatch: "In the new Parliament, each seat has a digital touch console and biometric/PIN voting.",
  },
];
