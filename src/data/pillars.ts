export type PillarId = "legislature" | "executive" | "judiciary";

export interface PillarInfo {
  id: PillarId;
  name: string;
  tagline: string;
  accentHex: string;
  badgeLabel: string;
  route: string;
  unionMembers: string;
  stateMembers: string;
  primaryRole: string;
  everydayExample: string;
  checksOnOthers: {
    target: string;
    how: string;
  }[];
}

export const THREE_PILLARS: PillarInfo[] = [
  {
    id: "legislature",
    name: "The Legislature",
    tagline: "Debates & makes the laws",
    accentHex: "#C85A17",
    badgeLabel: "Lawmakers",
    route: "/parliament",
    unionMembers: "President + Lok Sabha (MPs) + Rajya Sabha (MPs)",
    stateMembers: "Governor + Vidhan Sabha (MLAs) + Vidhan Parishad (in 6 states)",
    primaryRole:
      "Writes, debates, amends, and passes laws (Acts), approves government budgets and taxes, and questions ministers every day Parliament sits.",
    everydayExample:
      "Passes the Consumer Protection Act, Right to Information (RTI) Act, or new criminal laws (BNS/BNSS/BSA).",
    checksOnOthers: [
      {
        target: "Checks the Executive",
        how: "Asks tough questions during Question Hour, reviews spending via Parliamentary Committees, and can vote out the government via a No-Confidence Motion in Lok Sabha.",
      },
      {
        target: "Checks the Judiciary",
        how: "Can pass a new or amended law to fix a legal gap pointed out by a court (within Constitutional limits) and holds the sole power to impeach judges for proven misbehaviour.",
      },
    ],
  },
  {
    id: "executive",
    name: "The Executive",
    tagline: "Runs the country & enforces laws",
    accentHex: "#1D4ED8",
    badgeLabel: "Administrators",
    route: "/executive",
    unionMembers:
      "President, Prime Minister & Cabinet (Political) + IAS, IPS & Ministries (Permanent)",
    stateMembers:
      "Governor, Chief Minister & Ministers + State Civil Services, District Collectors & Police",
    primaryRole:
      "Implements laws passed by the Legislature, frames detailed operational Rules, delivers public services, runs policing and defence, and manages day-to-day governance.",
    everydayExample:
      "Issues your passport, runs government hospitals and railways, investigates crimes via police, and operates welfare portals like myScheme.",
    checksOnOthers: [
      {
        target: "Checks the Legislature",
        how: "Drafts most major Bills, sets Parliament's session schedule through the President/Governor, and can issue temporary Ordinances when Parliament is not sitting.",
      },
      {
        target: "Checks the Judiciary",
        how: "Formally notifies judicial appointments (after Collegium recommendations), funds court infrastructure, and enforces court orders on the ground.",
      },
    ],
  },
  {
    id: "judiciary",
    name: "The Judiciary",
    tagline: "Interprets laws & protects rights",
    accentHex: "#0F766E",
    badgeLabel: "Guardians of Law",
    route: "/judiciary",
    unionMembers: "Supreme Court of India (Chief Justice + Judges)",
    stateMembers: "25 High Courts + District, Sessions & Civil Courts",
    primaryRole:
      "Settles disputes between citizens, states, and the government; interprets what laws and the Constitution mean; and protects Fundamental Rights.",
    everydayExample:
      "Grants bail, hears property or consumer disputes, cancels illegal government orders via Writs, and strikes down unconstitutional laws.",
    checksOnOthers: [
      {
        target: "Checks the Legislature",
        how: "Exercises Judicial Review—if Parliament passes an Act that violates Fundamental Rights or the Constitution's Basic Structure, the Supreme Court can strike it down.",
      },
      {
        target: "Checks the Executive",
        how: "Can quash arbitrary police or ministry actions, punish officers for contempt if they ignore orders, and issue directives in Public Interest Litigations (PILs).",
      },
    ],
  },
];

export interface FrictionLoopStep {
  step: number;
  organ: PillarId;
  organLabel: string;
  title: string;
  description: string;
}

export interface FrictionLoopScenario {
  id: string;
  title: string;
  subtitle: string;
  steps: FrictionLoopStep[];
}

export const CHECKS_AND_BALANCES_LOOPS: FrictionLoopScenario[] = [
  {
    id: "lawmaking",
    title: "From Idea to Courtroom (How a Law Lives)",
    subtitle: "Example: How digital privacy & consumer laws move across all 3 organs",
    steps: [
      {
        step: 1,
        organ: "executive",
        organLabel: "Executive Drafts",
        title: "Ministry prepares a policy & draft Bill",
        description:
          "Cabinet ministers and career civil servants study a problem, publish a draft for public feedback (often tracked on Civis), and introduce a Bill in Parliament.",
      },
      {
        step: 2,
        organ: "legislature",
        organLabel: "Legislature Debates & Passes",
        title: "Lok Sabha & Rajya Sabha vote it into an Act",
        description:
          "MPs scrutinize the Bill in committees, debate amendments on the floor, and pass it. Once the President signs it, the Bill becomes an official Act.",
      },
      {
        step: 3,
        organ: "executive",
        organLabel: "Executive Enforces",
        title: "Notifications & detailed Rules roll out",
        description:
          "The Ministry publishes the enforcement date in the e-Gazette and writes practical Rules so officers, regulators, and police can apply it.",
      },
      {
        step: 4,
        organ: "judiciary",
        organLabel: "Judiciary Tests & Clarifies",
        title: "Citizens challenge unfair clauses in Court",
        description:
          "If someone argues a clause violates Fundamental Rights, High Courts or the Supreme Court interpret—or even strike down—that part.",
      },
    ],
  },
  {
    id: "friction",
    title: "When Organs Push Back (Checks in Action)",
    subtitle: "Real pattern: Online free speech & Section 66A (Shreya Singhal case)",
    steps: [
      {
        step: 1,
        organ: "legislature",
        organLabel: "Legislature Passes Law",
        title: "Parliament amends the IT Act (Section 66A)",
        description:
          "In 2008, Parliament added Section 66A criminalizing 'offensive' online messages, using broad, vague wording.",
      },
      {
        step: 2,
        organ: "executive",
        organLabel: "Executive Enforces",
        title: "Police arrest citizens over social media posts",
        description:
          "Because the wording was vague, state police across India began arresting citizens for harmless cartoons or political criticism.",
      },
      {
        step: 3,
        organ: "judiciary",
        organLabel: "Judiciary Strikes Down",
        title: "Supreme Court cancels Section 66A (2015)",
        description:
          "In Shreya Singhal v. Union of India, the Supreme Court ruled Section 66A violated Article 19(1)(a) Free Speech and struck down the entire section.",
      },
      {
        step: 4,
        organ: "executive",
        organLabel: "Executive Complies",
        title: "Union & State police must drop 66A charges",
        description:
          "The Supreme Court later directed all States and police forces to stop registering new cases under the struck-down law.",
      },
    ],
  },
];

export type GovernmentLevel = "union" | "state" | "concurrent" | "local";

export interface ResponsibilityItem {
  id: string;
  issue: string;
  category: string;
  level: GovernmentLevel;
  listName: string;
  whoHandlesIt: string;
  plainExplanation: string;
  whereToAct: string;
  portalUrl: string;
}

export const RESPONSIBILITY_ITEMS: ResponsibilityItem[] = [
  {
    id: "pothole",
    issue: "Broken neighbourhood road or pothole",
    category: "Civic Infrastructure",
    level: "local",
    listName: "Local Self-Government (73rd & 74th Amendments)",
    whoHandlesIt: "Municipal Corporation / Nagar Palika (Cities) or Gram Panchayat (Villages)",
    plainExplanation:
      "Your street, streetlights, drains, and ward parks are NOT managed by the Prime Minister or even your MP. Your elected Municipal Corporator / Ward Councillor and Municipal Commissioner handle them (while National Highways are Union).",
    whereToAct: "City Municipal Grievance Portal or CPGRAMS (for state/central links)",
    portalUrl: "https://pgportal.gov.in",
  },
  {
    id: "police-fir",
    issue: "Police station, FIR, or law & order",
    category: "Policing & Safety",
    level: "state",
    listName: "State List (Seventh Schedule)",
    whoHandlesIt: "State Police & State Home Department (headed by State CM / Home Minister)",
    plainExplanation:
      "Law and order and State Police are State subjects across India (exceptions include Delhi Police, which reports to the Union Home Ministry). Criminal procedure rules like BNSS are central, while day-to-day policing is run by your State.",
    whereToAct: "Local Police Station / State Citizen Portal (or 112 emergency)",
    portalUrl: "https://www.nyaaya.org",
  },
  {
    id: "passport",
    issue: "Passport, visa, or foreign citizenship",
    category: "Identity & Travel",
    level: "union",
    listName: "Union List (Seventh Schedule)",
    whoHandlesIt: "Ministry of External Affairs (Central Government)",
    plainExplanation:
      "Foreign affairs, passports, defence, and national borders belong exclusively to the Union Government in New Delhi so rules are uniform across all states.",
    whereToAct: "Passport Seva Portal",
    portalUrl: "https://www.passportindia.gov.in",
  },
  {
    id: "railways",
    issue: "Indian Railways, trains, or airports",
    category: "Transport",
    level: "union",
    listName: "Union List (Seventh Schedule)",
    whoHandlesIt: "Ministry of Railways / Ministry of Civil Aviation (Central Government)",
    plainExplanation:
      "Railways and civil aviation operate nationwide under the Central Government—which is why Parliament passes national rail budgets and policies, not state assemblies.",
    whereToAct: "RailMadad / CPGRAMS",
    portalUrl: "https://pgportal.gov.in",
  },
  {
    id: "garbage",
    issue: "Garbage collection & local water supply",
    category: "Civic Infrastructure",
    level: "local",
    listName: "Local Self-Government (11th & 12th Schedules)",
    whoHandlesIt: "Urban Local Body (Municipality) or Village Panchayat",
    plainExplanation:
      "Solid waste pickup, local drainage, and municipal tap supply are the daily duty of your city municipality or gram panchayat, funded by property taxes and state/central grants.",
    whereToAct: "Local Municipality App / Swachhata Portal",
    portalUrl: "https://pgportal.gov.in",
  },
  {
    id: "schools",
    issue: "Schools, college education & board exams",
    category: "Education",
    level: "concurrent",
    listName: "Concurrent List (Both Union & State)",
    whoHandlesIt: "Union Ministry of Education (CBSE/UGC) & State Education Departments",
    plainExplanation:
      "Education sits on the Concurrent List: both the Centre and States can pass laws on it. If a State law clashes with a valid Central law on a Concurrent subject, the Central law generally prevails.",
    whereToAct: "Ministry of Education / myScheme (Scholarships)",
    portalUrl: "https://www.myscheme.gov.in",
  },
  {
    id: "hospitals",
    issue: "Public hospitals & sanitation",
    category: "Health",
    level: "state",
    listName: "State List (with Union welfare schemes)",
    whoHandlesIt: "State Health Department & Municipal Clinics",
    plainExplanation:
      "Public health and district hospitals are primarily a State responsibility, though the Union funds national programs (like AIIMS and Ayushman Bharat).",
    whereToAct: "State Health Dept / myScheme Health Benefits",
    portalUrl: "https://www.myscheme.gov.in",
  },
  {
    id: "income-tax",
    issue: "Income Tax, GST rules & Currency",
    category: "Money & Taxes",
    level: "union",
    listName: "Union List + GST Council (Cooperative Federalism)",
    whoHandlesIt: "Union Ministry of Finance & RBI (GST decisions are joint via GST Council)",
    plainExplanation:
      "Income tax, customs duty, banking regulation, and printing rupees belong to the Union. GST is a unique shared system where Union and State finance ministers vote together in the GST Council.",
    whereToAct: "Income Tax Portal / Open Budgets India",
    portalUrl: "https://www.incometax.gov.in",
  },
  {
    id: "land-rent",
    issue: "Land records, stamp duty & rent disputes",
    category: "Property & Housing",
    level: "state",
    listName: "State List (Seventh Schedule)",
    whoHandlesIt: "State Revenue Department / Tehsildar / State Rent Authorities",
    plainExplanation:
      "Agricultural land, property registration, stamp duty, and local tenancy rules vary from state to state because land is a State subject.",
    whereToAct: "Your State Revenue / Bhulekh Portal",
    portalUrl: "https://igod.gov.in",
  },
  {
    id: "cybercrime",
    issue: "Online financial fraud or cyberbullying",
    category: "Digital Safety",
    level: "concurrent",
    listName: "Union Law (IT Act / BNS) + State Police Enforcement",
    whoHandlesIt: "Union Cyber Coordination (I4C) + State Cyber Police Stations",
    plainExplanation:
      "Digital laws are passed by Parliament, but State Cyber Police investigate complaints. Calling 1930 immediately triggers nationwide bank freezes on fraud transfers.",
    whereToAct: "National Cyber Crime Portal (1930)",
    portalUrl: "https://cybercrime.gov.in",
  },
  {
    id: "environment",
    issue: "Forest protection, wildlife & pollution",
    category: "Environment",
    level: "concurrent",
    listName: "Concurrent List & National Green Tribunal",
    whoHandlesIt: "Central & State Pollution Control Boards + Ministry of Environment",
    plainExplanation:
      "Forests and wildlife are on the Concurrent List. Citizens can also approach the National Green Tribunal (NGT) specifically for environmental damage.",
    whereToAct: "CPCB / National Green Tribunal",
    portalUrl: "https://greentribunal.gov.in",
  },
  {
    id: "defence",
    issue: "Army, Navy, Air Force & national borders",
    category: "National Security",
    level: "union",
    listName: "Union List (Seventh Schedule)",
    whoHandlesIt: "Union Ministry of Defence (President is Supreme Commander)",
    plainExplanation:
      "No state has its own army. Defence of India and armed forces are strictly under the Union Government.",
    whereToAct: "Ministry of Defence / India.gov.in",
    portalUrl: "https://www.india.gov.in",
  },
];
