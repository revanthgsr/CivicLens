export interface EverydayScenario {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  legalBasis: string;
  rights: string[];
  steps: string[];
  myths: {
    myth: string;
    reality: string;
  }[];
  actionLinks: {
    label: string;
    url: string;
  }[];
}

export const EVERYDAY_SCENARIOS: EverydayScenario[] = [
  {
    id: "police-fir",
    title: "Police Stop, Arrest & Filing an FIR",
    shortTitle: "Police & FIR",
    category: "Criminal Procedure (BNSS 2023)",
    summary:
      "Know what the police can and cannot do during a street stop, arrest, or when you walk into a station to report a crime.",
    legalBasis: "Article 22 of Constitution + Bharatiya Nagarik Suraksha Sanhita (BNSS, 2023 — replaced CrPC)",
    rights: [
      "Right to know the exact reason for arrest and see a warrant (for non-cognizable offences).",
      "Right to inform a family member or friend immediately about your arrest and location.",
      "Right to meet a lawyer of your choice during interrogation (and free legal aid via NALSA if you cannot afford one).",
      "Mandatory production before a Magistrate within 24 hours of arrest (excluding travel time).",
      "For women: generally cannot be arrested between sunset and sunrise without exceptional Magistrate permission, and search/arrest must be by a female officer.",
      "Zero FIR: Any police station MUST register an FIR for a cognizable offence regardless of where the incident happened, and forward it to the right station.",
    ],
    steps: [
      "Stay calm, ask for the officer's name/badge clearly, and do not sign blank papers.",
      "When reporting a serious crime, submit a written complaint and demand an FIR copy (free of cost by law).",
      "Under BNSS 2023, e-FIR options also exist for specified offences (signed within 3 days).",
      "If the station refuses to file an FIR, send your written complaint by registered post to the Superintendent of Police (SP) or approach a Magistrate.",
    ],
    myths: [
      {
        myth: "'This happened in another area, go to that police station.'",
        reality: "Under Zero FIR (now explicitly codified in BNSS), any station can and must register a cognizable offence and transfer it afterward.",
      },
      {
        myth: "'Police can keep someone at the station for days for questioning.'",
        reality: "Once arrested, police MUST produce the person before a Magistrate within 24 hours under Article 22.",
      },
    ],
    actionLinks: [
      { label: "Nyaaya Guide on FIR & Arrest", url: "https://nyaaya.org" },
      { label: "NALSA Free Legal Aid", url: "https://nalsa.gov.in" },
    ],
  },
  {
    id: "rti",
    title: "Filing a Right to Information (RTI) Request",
    shortTitle: "File an RTI",
    category: "Transparency & Governance",
    summary:
      "Ask almost any government office for official records, road budgets, exam answer sheets, or why your application is delayed.",
    legalBasis: "Right to Information Act, 2005",
    rights: [
      "Any Indian citizen can ask public authorities for existing records, files, inspection, or certified copies—you do NOT have to explain why you want it.",
      "Public Information Officer (PIO) must reply within 30 days (or 48 hours if it concerns life and liberty).",
      "Fee is minimal (₹10 for Central Government via rtionline.gov.in; free for Below Poverty Line citizens).",
      "If no reply or an unfair refusal arrives, you can file a First Appeal (free) and Second Appeal with the Information Commission.",
    ],
    steps: [
      "Identify which Central Ministry or State Department holds the record.",
      "Write short, specific questions asking for documents/data (avoid 'Why did you do this?'; ask 'Provide copy of order/budget/inspection report for X').",
      "Submit online at rtionline.gov.in (for Central Govt) or your State RTI portal and pay ₹10.",
      "Save the registration number; if 30 days pass without reply, file a First Appeal within 30 days.",
    ],
    myths: [
      {
        myth: "'You need a lawyer or stamp paper to file an RTI.'",
        reality: "No lawyer or stamp paper is needed—a plain-paper application or a 5-minute online form is enough.",
      },
      {
        myth: "'You can file an RTI against private companies.'",
        reality: "RTI applies directly to government/public authorities (though you can ask a government regulator for records it holds about a private entity).",
      },
    ],
    actionLinks: [
      { label: "RTI Online (Central Govt)", url: "https://rtionline.gov.in" },
      { label: "Central Information Commission", url: "https://cic.gov.in" },
    ],
  },
  {
    id: "consumer",
    title: "Consumer Rights, Defective Products & E-Commerce",
    shortTitle: "Consumer Rights",
    category: "Consumer Protection",
    summary:
      "How to act when an online platform refuses a genuine refund, a product fails during warranty, or a service overcharges unfairly.",
    legalBasis: "Consumer Protection Act, 2019 & E-Commerce Rules",
    rights: [
      "Right to be informed of MRP, expiry date, country of origin, and refund/return policy before purchase.",
      "Right against unfair trade practices, misleading ads, and 'dark patterns' (forced subscriptions/hidden fees).",
      "Right to file a complaint online at the Consumer Commission near where YOU live—not where the company's headquarters is.",
      "Zero court fee for claims up to ₹5 lakh in District Consumer Commission.",
    ],
    steps: [
      "Collect proof: tax invoice, screenshots of promises/chats, warranty card, and bank transaction ID.",
      "Send a clear written email/grievance to the company's Grievance Officer (mandatory for e-commerce sites).",
      "Call the National Consumer Helpline (1915) or register on consumerhelpline.gov.in for quick pre-litigation mediation.",
      "If unresolved, file a formal case online via e-Jagriti / edaakhil without needing to hire a lawyer.",
    ],
    myths: [
      {
        myth: "'Once sold, goods will never be taken back — printed on receipt.'",
        reality: "A shopkeeper's printed disclaimer cannot override your statutory right to return defective or substandard goods.",
      },
    ],
    actionLinks: [
      { label: "National Consumer Helpline (1915)", url: "https://consumerhelpline.gov.in" },
      { label: "e-Daakhil Consumer Filing", url: "https://edaakhil.nic.in" },
    ],
  },
  {
    id: "rent-tenant",
    title: "Rent Agreements, Deposits & Landlord-Tenant Basics",
    shortTitle: "Rent & Tenants",
    category: "Housing & Civil Law",
    summary:
      "Key rules to protect yourself from surprise evictions or unfair security-deposit deductions when renting a flat.",
    legalBasis: "State Rent Control Acts, Model Tenancy Principles & Transfer of Property Act",
    rights: [
      "A landlord cannot throw out a tenant by changing locks or cutting electricity/water—eviction requires due notice/legal process.",
      "Written agreements specify rent, notice period, repair duties, and deposit return terms—making disputes easy to prove.",
      "Agreements of 11 months are common to avoid compulsory stamp-duty registration (though 12+ month leases MUST be registered).",
    ],
    steps: [
      "Always get a signed written rent agreement—never rely solely on WhatsApp promises.",
      "Take timestamped photos/video of the house condition and appliances on Day 1 and share via email.",
      "Pay rent and security deposit via UPI/bank transfer so you have clear receipts.",
      "Follow the agreed notice period in writing before vacating and do a joint handover checklist.",
    ],
    myths: [
      {
        myth: "'A landlord can keep the entire security deposit for normal wear and tear.'",
        reality: "Deposits only cover actual unpaid rent/bills or real damage beyond normal everyday use.",
      },
    ],
    actionLinks: [
      { label: "Nyaaya Everyday Rent Guides", url: "https://nyaaya.org" },
      { label: "India Code (Acts Repository)", url: "https://www.indiacode.nic.in" },
    ],
  },
  {
    id: "cybercrime",
    title: "Online Fraud, UPI Scams & Cyberbullying",
    shortTitle: "Cybercrime (1930)",
    category: "Digital Safety",
    summary:
      "Minutes matter when money is stolen via UPI/OTP scams or someone harasses/impersonates you online.",
    legalBasis: "Information Technology Act, 2000 & Bharatiya Nyaya Sanhita (BNS 2023)",
    rights: [
      "Immediate bank-freeze protection via the national 1930 cyber helpline—the faster you report, the higher the chance funds are put on hold before withdrawal.",
      "Strict protection against non-consensual sharing of private images, identity theft, and cyberstalking.",
      "Option to report cyber harassment anonymously/sensitively on the national portal.",
    ],
    steps: [
      "Within the golden hour, call 1930 (National Cyber Fraud Helpline) or submit on cybercrime.gov.in.",
      "Simultaneously notify your bank's fraud desk and block compromised cards/UPI IDs.",
      "Do NOT delete screenshots, fraudulent URLs, phone numbers, or transaction UTR numbers—they are crucial evidence.",
      "Take the acknowledgement number to your nearest Cyber Police Station if needed.",
    ],
    myths: [
      {
        myth: "'Once money leaves via UPI, police cannot trace or stop it.'",
        reality: "Calling 1930 quickly links banks across India to freeze the recipient's layered accounts while funds are still in the banking system.",
      },
    ],
    actionLinks: [
      { label: "National Cyber Crime Portal (1930)", url: "https://cybercrime.gov.in" },
      { label: "RBI Sachet (Financial Frauds)", url: "https://sachet.rbi.org.in" },
    ],
  },
  {
    id: "legal-aid",
    title: "Getting Free Legal Advice & Aid (NALSA / Tele-Law)",
    shortTitle: "Free Legal Aid",
    category: "Access to Justice",
    summary:
      "Article 39A of the Constitution promises equal justice—meaning you should never lose your rights because you can't afford a lawyer.",
    legalBasis: "Article 39A + Legal Services Authorities Act, 1987",
    rights: [
      "Free legal aid (lawyer fees, court fees, drafting) is legally guaranteed to women, children, SC/ST citizens, persons with disabilities, industrial workmen, victims of disasters/trafficking, custody detainees, and low-income citizens (below state threshold).",
      "Anyone can get pre-litigation legal advice through Tele-Law and resolve disputes faster without heavy fees at Lok Adalats.",
    ],
    steps: [
      "Call the NALSA helpline 15100 for free legal assistance across India.",
      "Visit your District Legal Services Authority (DLSA) office located inside every District Court complex.",
      "Use Tele-Law (tele-law.in) or visit a nearby Common Service Centre (CSC) to speak with a panel lawyer via video.",
      "For pending compoundable disputes (bills, bank loans, minor civil claims), opt for Lok Adalat—orders are final and have no court fee.",
    ],
    myths: [
      {
        myth: "'Free legal aid is charity—anyone using it has no real standing in court.'",
        reality: "It is a statutory and constitutional entitlement; NALSA panel lawyers represent citizens from District Courts up to the Supreme Court.",
      },
    ],
    actionLinks: [
      { label: "NALSA Portal (Helpline 15100)", url: "https://nalsa.gov.in" },
      { label: "Tele-Law Video Legal Advice", url: "https://www.tele-law.in" },
    ],
  },
];
