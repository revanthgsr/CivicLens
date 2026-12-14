export interface ExecutiveWing {
  id: "political" | "permanent";
  title: string;
  subtitle: string;
  whoTheyAre: string[];
  howSelected: string;
  term: string;
  coreJob: string;
  everydayImpact: string;
}

export const EXECUTIVE_WINGS: ExecutiveWing[] = [
  {
    id: "political",
    title: "Political Executive",
    subtitle: "Elected leaders who set policy direction",
    whoTheyAre: [
      "President of India (Constitutional Head of State; acts on Cabinet advice)",
      "Prime Minister & Union Council of Ministers (Central level)",
      "Governor, Chief Minister & State Ministers (State level)",
    ],
    howSelected:
      "Chosen from elected MPs/MLAs of the party or coalition that holds a majority in Lok Sabha or the State Vidhan Sabha.",
    term: "Usually 5 years (or as long as they keep the confidence of the House).",
    coreJob:
      "Decides national/state priorities, introduces Bills in Parliament/Assembly, approves budgets, and oversees ministries.",
    everydayImpact:
      "Announces major schemes (e.g., health insurance, highway expansion), decides fuel/tax policy proposals, and answers to voters every election.",
  },
  {
    id: "permanent",
    title: "Permanent Executive (Civil Services)",
    subtitle: "Non-political career officers who run the machinery daily",
    whoTheyAre: [
      "IAS (Indian Administrative Service) — Secretaries, District Collectors / DMs",
      "IPS (Indian Police Service) — Police Commissioners, SPs, State Police",
      "IFS, IRS & State Civil Services — Tax officers, diplomats, municipal & block officers",
    ],
    howSelected:
      "Selected strictly by merit through competitive exams (UPSC / State PSCs), regardless of which political party wins elections.",
    term: "Career service until retirement (usually age 60).",
    coreJob:
      "Drafts detailed Rules under laws, runs government departments, issues documents, collects taxes, maintains law & order, and delivers public services neutrally.",
    everydayImpact:
      "Runs your District Collectorate, ration/welfare offices, passport & tax offices, and local police stations—even when governments change.",
  },
];

export interface DelegatedRuleStep {
  step: number;
  label: string;
  example: string;
}

export const DELEGATED_LEGISLATION_FLOW: DelegatedRuleStep[] = [
  {
    step: 1,
    label: "Parliament passes the broad Act",
    example: "Example: Parliament passes the Motor Vehicles Act setting broad safety & licensing principles.",
  },
  {
    step: 2,
    label: "Ministry writes detailed Rules & Notifications",
    example: "Ministry of Road Transport sets exact helmet standards, speed limits, and digital DL rules without needing Parliament to vote on every tweak.",
  },
  {
    step: 3,
    label: "Published in e-Gazette & enforced on the ground",
    example: "Notified on egazette.gov.in; Traffic Police and Regional Transport Offices (RTOs) enforce it across cities.",
  },
];

export interface CourtTier {
  level: number;
  name: string;
  count: string;
  where: string;
  whatTheyHear: string;
  powerHighlight: string;
}

export const COURT_PYRAMID: CourtTier[] = [
  {
    level: 1,
    name: "Supreme Court of India",
    count: "1 Apex Court (Chief Justice of India + up to 33 Judges)",
    where: "Tilak Marg, New Delhi",
    whatTheyHear:
      "Disputes between States or Centre vs. States, appeals from High Courts, and direct Fundamental Rights petitions (Article 32).",
    powerHighlight:
      "Final interpreter of the Constitution. Every ruling (precedent) binds ALL courts in India (Article 141).",
  },
  {
    level: 2,
    name: "High Courts",
    count: "25 High Courts across India (some shared by multiple states/UTs)",
    where: "State Capitals / Designated Seats",
    whatTheyHear:
      "Appeals from District Courts, serious civil/criminal matters, and Writ Petitions against State/Central authorities (Article 226).",
    powerHighlight:
      "Supervises all subordinate courts in that State and has even wider Writ jurisdiction than the Supreme Court (can protect both Fundamental and ordinary legal rights).",
  },
  {
    level: 3,
    name: "District, Sessions & Subordinate Courts (+ Tribunals)",
    count: "Hundreds of District Courts & Thousands of Taluka/Magistrate Courts",
    where: "Every District & Sub-division",
    whatTheyHear:
      "Where almost all real-world cases START: FIRs, bail, criminal trials (Magistrate / Sessions Judge), property, family, and contract suits (Civil Judge), plus Consumer/Labour/Green Tribunals.",
    powerHighlight:
      "Trial courts examine witnesses and evidence first-hand. You can track real district & high court case statuses live on eCourts.gov.in.",
  },
];

export interface CaseStage {
  step: number;
  stage: string;
  description: string;
}

export const CRIMINAL_CASE_STAGES: CaseStage[] = [
  {
    step: 1,
    stage: "FIR / Complaint (BNSS)",
    description:
      "For serious ('cognizable') offences, police record a First Information Report (FIR) and give the complainant a free copy.",
  },
  {
    step: 2,
    stage: "Investigation & Bail",
    description:
      "Police gather evidence and record statements. If arrested, the person must be brought before a Magistrate within 24 hours; courts decide Bail.",
  },
  {
    step: 3,
    stage: "Charge Sheet & Framing of Charges",
    description:
      "Police file a Charge Sheet (Final Report) in court. The Magistrate/Sessions Judge decides which exact BNS sections apply.",
  },
  {
    step: 4,
    stage: "Trial Before a Judge (No Jury)",
    description:
      "Prosecution and defence examine witnesses and present evidence directly before a Judge—India abolished jury trials decades ago.",
  },
  {
    step: 5,
    stage: "Judgment & Appeal",
    description:
      "The Judge gives a reasoned written verdict (acquittal or conviction). Either side can appeal upward to Sessions Court, High Court, or Supreme Court.",
  },
];

export const CIVIL_CASE_STAGES: CaseStage[] = [
  {
    step: 1,
    stage: "Legal Notice & Plaint (CPC)",
    description:
      "Often starts with a written Legal Notice. If unresolved, the plaintiff files a formal 'Plaint' in the Civil Court with relevant documents.",
  },
  {
    step: 2,
    stage: "Summons & Written Statement",
    description:
      "The court sends a Summons to the other party (defendant), who files a Written Statement replying to the claims.",
  },
  {
    step: 3,
    stage: "Framing of Issues & Mediation",
    description:
      "The Judge lists the exact disputed questions ('Issues') and may encourage Lok Adalat or Mediation to settle faster.",
  },
  {
    step: 4,
    stage: "Evidence & Written Arguments",
    description:
      "Both sides submit contracts, property deeds, or witness testimony, followed by legal arguments citing Bare Acts and precedents.",
  },
  {
    step: 5,
    stage: "Decree & Execution",
    description:
      "The Judge passes a Judgment and Decree (e.g., pay compensation or restore property), which can be appealed or enforced via court execution.",
  },
];

export interface WritInfo {
  name: string;
  literalMeaning: string;
  plainEnglish: string;
  example: string;
}

export const FIVE_WRITS: WritInfo[] = [
  {
    name: "Habeas Corpus",
    literalMeaning: "You may have the body",
    plainEnglish:
      "Protects against illegal detention. Orders police or any authority holding someone secretly or unlawfully to bring them physically before the court.",
    example: "Police detain someone without producing them before a Magistrate within 24 hours; family files Habeas Corpus in High Court.",
  },
  {
    name: "Mandamus",
    literalMeaning: "We command",
    plainEnglish:
      "Orders a public official, government body, or lower court to perform a legal duty they are refusing or failing to do.",
    example: "A municipality refuses to process a statutory license or safety duty despite meeting every legal rule.",
  },
  {
    name: "Certiorari",
    literalMeaning: "To be certified / informed",
    plainEnglish:
      "Quashes (cancels) an illegal order already passed by a lower court, tribunal, or quasi-judicial authority that exceeded its power.",
    example: "A tribunal passes a penalty order without giving the citizen a fair hearing.",
  },
  {
    name: "Prohibition",
    literalMeaning: "To forbid",
    plainEnglish:
      "Stops a lower court or tribunal mid-way when it is acting outside its jurisdiction—before it finishes passing a wrong order.",
    example: "A consumer commission starts hearing a criminal case it has no legal authority to try.",
  },
  {
    name: "Quo Warranto",
    literalMeaning: "By what authority?",
    plainEnglish:
      "Challenges a person holding a public government office illegally when they do not meet the constitutional or statutory qualifications.",
    example: "A citizen questions an ineligible appointment to a statutory public commission.",
  },
];
