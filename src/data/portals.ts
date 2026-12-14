export type PortalPillar =
  | "Constitution"
  | "Legislature"
  | "Executive"
  | "Judiciary"
  | "Everyday Citizen";

export type PortalType = "Official Government" | "Independent Civic-Tech";

export interface PortalEntry {
  id: string;
  name: string;
  url: string;
  domain: string;
  pillar: PortalPillar;
  type: PortalType;
  bestFor: string;
  description: string;
}

export const OFFICIAL_PORTALS: PortalEntry[] = [
  {
    id: "digital-sansad",
    name: "Digital Sansad",
    url: "https://sansad.in",
    domain: "sansad.in",
    pillar: "Legislature",
    type: "Official Government",
    bestFor: "Tracking Lok Sabha & Rajya Sabha debates, Bills, MP profiles & agendas",
    description:
      "The official unified portal of the Parliament of India covering live house business, daily bulletins, Questions & Answers, and committee reports.",
  },
  {
    id: "sansad-tv",
    name: "Sansad TV (YouTube / Portal)",
    url: "https://www.youtube.com/@SansadTV",
    domain: "youtube.com/@SansadTV",
    pillar: "Legislature",
    type: "Official Government",
    bestFor: "Watching real Question Hour, Bill debates & parliamentary speeches",
    description:
      "Official broadcaster of Lok Sabha and Rajya Sabha proceedings—essential for seeing how Indian MPs actually debate laws.",
  },
  {
    id: "neva",
    name: "National e-Vidhan Application (NeVA)",
    url: "https://neva.gov.in",
    domain: "neva.gov.in",
    pillar: "Legislature",
    type: "Official Government",
    bestFor: "State Legislative Assembly (Vidhan Sabha) business",
    description:
      "Digital platform bringing State Legislatures (where MLAs sit) into a unified paperless portal.",
  },
  {
    id: "prs",
    name: "PRS Legislative Research",
    url: "https://prsindia.org",
    domain: "prsindia.org",
    pillar: "Legislature",
    type: "Independent Civic-Tech",
    bestFor: "Plain-English Bill summaries, Budget trackers & MP/MLA report cards",
    description:
      "Non-profit research organization making Parliament and State Assembly Bills, budgets, and attendance stats transparent for citizens.",
  },
  {
    id: "civis",
    name: "Civis",
    url: "https://www.civis.vote",
    domain: "civis.vote",
    pillar: "Legislature",
    type: "Independent Civic-Tech",
    bestFor: "Reading & submitting citizen feedback on draft laws",
    description:
      "Translates upcoming draft government policies and bills into simple summaries so citizens can submit official consultation feedback.",
  },
  {
    id: "myneta",
    name: "MyNeta (ADR & National Election Watch)",
    url: "https://myneta.info",
    domain: "myneta.info",
    pillar: "Legislature",
    type: "Independent Civic-Tech",
    bestFor: "Checking MP/MLA assets, education & criminal cases",
    description:
      "Searchable database of mandatory election affidavits filed by candidates with the Election Commission of India.",
  },
  {
    id: "eci",
    name: "Election Commission of India",
    url: "https://www.eci.gov.in",
    domain: "eci.gov.in",
    pillar: "Legislature",
    type: "Official Government",
    bestFor: "Voter registration, election schedules & official results",
    description:
      "Constitutional authority conducting Lok Sabha, Rajya Sabha, Presidential, and State Assembly elections.",
  },
  {
    id: "constitution-clpr",
    name: "Constitution of India (CLPR)",
    url: "https://www.constitutionofindia.net",
    domain: "constitutionofindia.net",
    pillar: "Constitution",
    type: "Independent Civic-Tech",
    bestFor: "Reading Constituent Assembly Debates & constitutional history",
    description:
      "Digitizes every day of the 1946–1949 Constituent Assembly Debates alongside an annotated Constitution.",
  },
  {
    id: "legislative-dept",
    name: "Legislative Department (Official Constitution)",
    url: "https://legislative.gov.in/constitution-of-india/",
    domain: "legislative.gov.in",
    pillar: "Constitution",
    type: "Official Government",
    bestFor: "Official updated Constitution PDFs in multiple Indian languages",
    description:
      "Government of India source for the authoritative text of the Constitution in English, Hindi, and regional languages.",
  },
  {
    id: "indiacode",
    name: "India Code",
    url: "https://www.indiacode.nic.in",
    domain: "indiacode.nic.in",
    pillar: "Judiciary",
    type: "Official Government",
    bestFor: "Reading official Bare Acts (BNS, BNSS, BSA, RTI, Consumer Act, etc.)",
    description:
      "Official central repository containing the exact legal text of all Central and State Acts in force.",
  },
  {
    id: "egazette",
    name: "e-Gazette of India",
    url: "https://egazette.gov.in",
    domain: "egazette.gov.in",
    pillar: "Executive",
    type: "Official Government",
    bestFor: "Checking when a new law or government notification officially starts",
    description:
      "The official digital Gazette where enacted Acts, executive Rules, and government notifications are legally published.",
  },
  {
    id: "myscheme",
    name: "myScheme",
    url: "https://www.myscheme.gov.in",
    domain: "myscheme.gov.in",
    pillar: "Executive",
    type: "Official Government",
    bestFor: "Finding government scholarships, pensions & welfare schemes you qualify for",
    description:
      "One-stop eligibility search across Central and State government schemes with direct application links.",
  },
  {
    id: "rtionline",
    name: "RTI Online",
    url: "https://rtionline.gov.in",
    domain: "rtionline.gov.in",
    pillar: "Everyday Citizen",
    type: "Official Government",
    bestFor: "Filing Right to Information applications to Central Ministries online",
    description:
      "Official portal to submit RTI requests, pay the ₹10 fee digitally, track replies, and file First Appeals.",
  },
  {
    id: "cpgrams",
    name: "CPGRAMS (Public Grievances)",
    url: "https://pgportal.gov.in",
    domain: "pgportal.gov.in",
    pillar: "Executive",
    type: "Official Government",
    bestFor: "Filing complaints against Central/State government service delays",
    description:
      "Centralised Public Grievance Redress and Monitoring System connecting citizens to government ministries and departments.",
  },
  {
    id: "data-gov",
    name: "Open Government Data (OGD) India",
    url: "https://data.gov.in",
    domain: "data.gov.in",
    pillar: "Executive",
    type: "Official Government",
    bestFor: "Public datasets & APIs from Indian ministries",
    description:
      "Central open-data catalog hosted by NIC for datasets on budgets, health, transport, and governance.",
  },
  {
    id: "ecourts",
    name: "eCourts India & NJDG",
    url: "https://ecourts.gov.in",
    domain: "ecourts.gov.in",
    pillar: "Judiciary",
    type: "Official Government",
    bestFor: "Checking live court case statuses, hearing dates & daily orders",
    description:
      "Provides nationwide digital access to District and High Court case histories, alongside the National Judicial Data Grid (NJDG).",
  },
  {
    id: "escr",
    name: "e-SCR (Supreme Court Reports)",
    url: "https://digiscr.sci.gov.in",
    domain: "digiscr.sci.gov.in",
    pillar: "Judiciary",
    type: "Official Government",
    bestFor: "Free official Supreme Court judgments",
    description:
      "Electronic Supreme Court Reports offering free, searchable access to official apex court verdicts.",
  },
  {
    id: "indian-kanoon",
    name: "Indian Kanoon",
    url: "https://indiankanoon.org",
    domain: "indiankanoon.org",
    pillar: "Judiciary",
    type: "Independent Civic-Tech",
    bestFor: "Searching any Supreme Court / High Court judgment or Bare Act section",
    description:
      "India's most widely used free legal search engine indexing millions of judgments and statutes.",
  },
  {
    id: "scobserver",
    name: "Supreme Court Observer",
    url: "https://scobserver.in",
    domain: "scobserver.in",
    pillar: "Judiciary",
    type: "Independent Civic-Tech",
    bestFor: "Clear summaries of major ongoing Constitution Bench cases",
    description:
      "Independent legal journalism tracking major Supreme Court hearings, arguments, and judicial trends.",
  },
  {
    id: "nyaaya",
    name: "Nyaaya",
    url: "https://nyaaya.org",
    domain: "nyaaya.org",
    pillar: "Everyday Citizen",
    type: "Independent Civic-Tech",
    bestFor: "Detailed plain-English everyday law explainers across Indian states",
    description:
      "Open-access digital resource translating everyday Indian laws (family, labour, crime, property) into simple guides.",
  },
  {
    id: "nalsa",
    name: "NALSA & Tele-Law",
    url: "https://nalsa.gov.in",
    domain: "nalsa.gov.in",
    pillar: "Everyday Citizen",
    type: "Official Government",
    bestFor: "Free government legal aid (Helpline 15100) & pre-litigation advice",
    description:
      "National Legal Services Authority providing free lawyers and Lok Adalat dispute resolution for eligible citizens.",
  },
  {
    id: "cybercrime",
    name: "National Cyber Crime Portal (1930)",
    url: "https://cybercrime.gov.in",
    domain: "cybercrime.gov.in",
    pillar: "Everyday Citizen",
    type: "Official Government",
    bestFor: "Reporting UPI/online financial fraud & cyber harassment immediately",
    description:
      "Government of India portal and 1930 helpline to freeze stolen funds quickly and report cyber offences.",
  },
  {
    id: "consumer-helpline",
    name: "National Consumer Helpline (1915)",
    url: "https://consumerhelpline.gov.in",
    domain: "consumerhelpline.gov.in",
    pillar: "Everyday Citizen",
    type: "Official Government",
    bestFor: "Resolving defective products, refund refusals & e-commerce disputes",
    description:
      "Official pre-litigation portal connecting dissatisfied consumers directly with company grievance desks.",
  },
];

export interface GlossaryTerm {
  term: string;
  category: "Parliament & Laws" | "Courts & Cases" | "Rights & Citizen Action";
  meaning: string;
}

export const LEGAL_GLOSSARY: GlossaryTerm[] = [
  {
    term: "Bare Act",
    category: "Parliament & Laws",
    meaning:
      "The exact, word-for-word text of a law passed by Parliament or a State Assembly, without any textbook commentary or opinions.",
  },
  {
    term: "Bill vs. Act",
    category: "Parliament & Laws",
    meaning:
      "A Bill is a proposed draft law being debated in Parliament. Once both Houses pass it and the President signs it, it becomes an Act (binding law).",
  },
  {
    term: "Ordinance",
    category: "Parliament & Laws",
    meaning:
      "A temporary emergency law issued by the President (or Governor) when Parliament/Assembly is not in session. It expires unless approved within 6 weeks after the House meets again.",
  },
  {
    term: "Delegated Legislation (Rules)",
    category: "Parliament & Laws",
    meaning:
      "Detailed day-to-day operational rules written by a Government Ministry under powers granted by a parent Act passed by Parliament.",
  },
  {
    term: "Gazette Notification",
    category: "Parliament & Laws",
    meaning:
      "Official publication on egazette.gov.in that announces when an Act or government rule legally takes effect.",
  },
  {
    term: "BNS, BNSS & BSA (2023–24)",
    category: "Courts & Cases",
    meaning:
      "Bharatiya Nyaya Sanhita (replaced IPC for crimes/punishments), Bharatiya Nagarik Suraksha Sanhita (replaced CrPC for police/court procedure), and Bharatiya Sakshya Adhiniyam (replaced Evidence Act)—effective July 1, 2024.",
  },
  {
    term: "FIR & Zero FIR",
    category: "Rights & Citizen Action",
    meaning:
      "First Information Report—the first written police record of a serious ('cognizable') crime. A Zero FIR can be filed at ANY police station regardless of where the crime occurred.",
  },
  {
    term: "Cognizable vs. Non-Cognizable Offence",
    category: "Courts & Cases",
    meaning:
      "In a cognizable offence (e.g., theft, assault), police can register an FIR and investigate without prior Magistrate permission. Non-cognizable offences require a Magistrate's order.",
  },
  {
    term: "Bail (Regular & Anticipatory)",
    category: "Courts & Cases",
    meaning:
      "Temporary release of an accused person while trial is pending, usually against a promise/bond to appear in court. Anticipatory bail is sought before arrest when someone fears false implication.",
  },
  {
    term: "Writ",
    category: "Rights & Citizen Action",
    meaning:
      "A formal written order from the Supreme Court (Article 32) or a High Court (Article 226) directing the government, police, or a lower court to protect a citizen's rights.",
  },
  {
    term: "PIL (Public Interest Litigation)",
    category: "Rights & Citizen Action",
    meaning:
      "A petition filed in a High Court or Supreme Court by any public-spirited citizen or group to protect rights of disadvantaged people or issues like clean air—even if the filer isn't personally harmed.",
  },
  {
    term: "Judicial Review",
    category: "Courts & Cases",
    meaning:
      "Power of the Supreme Court and High Courts to examine laws passed by Parliament or orders by the Executive and strike them down if they violate the Constitution.",
  },
  {
    term: "Basic Structure Doctrine",
    category: "Parliament & Laws",
    meaning:
      "Rule from the 1973 Kesavananda Bharati judgment: Parliament can amend the Constitution, but cannot alter its core identity (democracy, secularism, judicial review, federalism).",
  },
  {
    term: "Stare Decisis (Precedent)",
    category: "Courts & Cases",
    meaning:
      "Principle that lower courts must follow the legal interpretations laid down in earlier rulings by higher courts (Supreme Court rulings bind all courts in India).",
  },
  {
    term: "Collegium System",
    category: "Courts & Cases",
    meaning:
      "System in which the Chief Justice of India and senior Supreme Court judges recommend appointments and transfers of High Court and Supreme Court judges to the Executive.",
  },
  {
    term: "MP vs. MLA",
    category: "Parliament & Laws",
    meaning:
      "MPs (Members of Parliament) sit in New Delhi to make national laws; MLAs (Members of Legislative Assembly) sit in their State capital's Vidhan Sabha to make State laws.",
  },
  {
    term: "Samvidhan Sadan",
    category: "Parliament & Laws",
    meaning:
      "Official name of India's historic circular Old Parliament House in New Delhi, where the Constitution was drafted; live sessions moved to the New Parliament Building in Sept 2023.",
  },
  {
    term: "Lok Adalat",
    category: "Rights & Citizen Action",
    meaning:
      "'People's Court' organized by Legal Services Authorities where parties settle pending or pre-litigation disputes amicably with zero court fee and a final binding award.",
  },
];
