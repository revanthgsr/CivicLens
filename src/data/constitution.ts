export interface PreambleTerm {
  word: string;
  meaning: string;
  whyItMatters: string;
}

export const PREAMBLE_TERMS: PreambleTerm[] = [
  {
    word: "WE, THE PEOPLE OF INDIA",
    meaning: "Power flows from ordinary citizens—not from a king, foreign parliament, or single ruler.",
    whyItMatters: "The Constitution is a promise made by Indians to ourselves; elected leaders are temporary trustees.",
  },
  {
    word: "SOVEREIGN",
    meaning: "India is completely independent and takes its own internal and foreign decisions.",
    whyItMatters: "No external country or authority can dictate Indian laws.",
  },
  {
    word: "SOCIALIST",
    meaning: "Added by the 42nd Amendment (1976); aims at reducing extreme inequality and ensuring welfare.",
    whyItMatters: "India blends a market economy with public welfare programs like subsidized food, education, and healthcare.",
  },
  {
    word: "SECULAR",
    meaning: "The State has no official religion and treats all faiths—and non-believers—equally.",
    whyItMatters: "Every citizen has freedom of conscience and religion under Articles 25–28.",
  },
  {
    word: "DEMOCRATIC",
    meaning: "Citizens choose their rulers through free, regular elections on universal adult suffrage (18+).",
    whyItMatters: "Every adult citizen—regardless of wealth, gender, or caste—has exactly one equal vote.",
  },
  {
    word: "REPUBLIC",
    meaning: "India's Head of State (the President) is elected—never a hereditary monarch.",
    whyItMatters: "Every public office in India is open to citizens without royal birthright.",
  },
  {
    word: "JUSTICE",
    meaning: "Social, economic, and political fairness—ending discrimination and ensuring equal political voice.",
    whyItMatters: "Laws and courts must protect the vulnerable, not just the powerful.",
  },
  {
    word: "LIBERTY",
    meaning: "Freedom of thought, expression, belief, faith, and worship.",
    whyItMatters: "Protects your right to speak, question authority, and live freely within reasonable constitutional limits.",
  },
  {
    word: "EQUALITY",
    meaning: "Equal status and equal opportunity before the law.",
    whyItMatters: "Government cannot discriminate based on religion, race, caste, sex, or place of birth.",
  },
  {
    word: "FRATERNITY",
    meaning: "A sense of common brotherhood ensuring the dignity of every individual and unity of India.",
    whyItMatters: "Democracy collapses without mutual respect among diverse citizens.",
  },
];

export interface FundamentalRightGroup {
  id: string;
  articles: string;
  title: string;
  givesYou: string;
  reasonableLimits: string;
  realLifeExample: string;
}

export const FUNDAMENTAL_RIGHTS: FundamentalRightGroup[] = [
  {
    id: "equality",
    articles: "Articles 14 – 18",
    title: "Right to Equality",
    givesYou:
      "Equal protection before the law; bans discrimination by the State on religion, race, caste, sex, or birthplace; guarantees equal opportunity in public jobs; abolishes untouchability (Art. 17) and royal titles (Art. 18).",
    reasonableLimits:
      "Government can make special affirmative-action provisions for women, children, and historically disadvantaged communities to achieve real fairness.",
    realLifeExample:
      "A government office cannot reject your application because of your caste, gender, or home state.",
  },
  {
    id: "freedom",
    articles: "Articles 19 – 22",
    title: "Right to Freedom",
    givesYou:
      "Six freedoms (speech & expression, peaceful assembly, forming associations, moving/residing anywhere in India, practicing any profession); protection in criminal convictions; Right to Life & Personal Liberty (Art. 21); Right to Education for ages 6–14 (Art. 21A); and safeguards against arbitrary arrest (Art. 22).",
    reasonableLimits:
      "Speech cannot incite violence, defamation, or endanger sovereignty/public order; movement can be restricted in protected tribal zones or health emergencies.",
    realLifeExample:
      "Article 21 covers the right to privacy, clean environment, livelihood, and a fair trial—and Article 22 guarantees being told why you are arrested and seeing a Magistrate within 24 hours.",
  },
  {
    id: "exploitation",
    articles: "Articles 23 – 24",
    title: "Right against Exploitation",
    givesYou:
      "Bans human trafficking, forced unpaid labour ('begar'), and employing children under 14 in factories, mines, or hazardous jobs.",
    reasonableLimits:
      "The State may impose compulsory service strictly for public purposes (without discrimination on religion/caste/class).",
    realLifeExample:
      "Any factory employing an 11-year-old or an employer withholding wages to force someone to work is committing a constitutional and criminal violation.",
  },
  {
    id: "religion",
    articles: "Articles 25 – 28",
    title: "Right to Freedom of Religion",
    givesYou:
      "Freedom of conscience to profess, practice, and propagate any religion (or hold no religion), manage religious affairs, and avoid compulsory religious instruction in State-funded schools.",
    reasonableLimits:
      "Subject to public order, morality, and health—and the State can regulate secular financial/administrative aspects or social reform.",
    realLifeExample:
      "You cannot be forced to pay taxes specifically for promoting a particular religion or attend religious prayer in a government-run school.",
  },
  {
    id: "cultural",
    articles: "Articles 29 – 30",
    title: "Cultural & Educational Rights",
    givesYou:
      "Any community with a distinct language, script, or culture can conserve it; religious and linguistic minorities can set up and administer their own educational institutions.",
    reasonableLimits:
      "State can regulate educational standards, teacher qualifications, and basic transparency—and cannot discriminate when granting aid.",
    realLifeExample:
      "A linguistic or religious minority community in any state can establish and run a school preserving its heritage.",
  },
  {
    id: "remedies",
    articles: "Article 32",
    title: "Right to Constitutional Remedies",
    givesYou:
      "Called the 'Heart and Soul' of the Constitution by Dr. B.R. Ambedkar—gives every citizen the direct right to approach the Supreme Court (and High Courts under Art. 226) to enforce Fundamental Rights via Writs.",
    reasonableLimits:
      "May only be suspended temporarily during a formally proclaimed National Emergency (and even then, Articles 20 & 21 can NEVER be suspended).",
    realLifeExample:
      "Rights on paper are useless without enforcement—Article 32 lets a citizen drag the government directly to the Supreme Court if a Fundamental Right is violated.",
  },
];

export const FUNDAMENTAL_DUTIES: string[] = [
  "Respect the Constitution, National Flag, and National Anthem.",
  "Cherish the noble ideals of India's freedom struggle.",
  "Uphold and protect the sovereignty, unity, and integrity of India.",
  "Defend the country and render national service when called upon.",
  "Promote harmony and brotherhood across religious, linguistic, and regional diversity; renounce practices derogatory to the dignity of women.",
  "Value and preserve India's rich composite heritage.",
  "Protect forests, lakes, rivers, and wildlife, and have compassion for living creatures.",
  "Develop scientific temper, humanism, and the spirit of inquiry and reform.",
  "Safeguard public property and abjure violence.",
  "Strive toward excellence in individual and collective activity.",
  "Parents/guardians must provide opportunities for education to children aged 6 to 14.",
];

export interface LandmarkCase {
  id: string;
  name: string;
  year: string;
  coreTopic: string;
  hook: string;
  story: string;
  whatChanged: string;
}

export const LANDMARK_CASES: LandmarkCase[] = [
  {
    id: "kesavananda",
    name: "Kesavananda Bharati v. State of Kerala",
    year: "1973",
    coreTopic: "Basic Structure Doctrine",
    hook: "Can Parliament rewrite the entire Constitution and abolish democracy?",
    story:
      "A monastery head challenged Kerala land reforms and broader constitutional amendments that tried to shield laws from judicial review. A historic 13-judge Supreme Court bench heard the case for months.",
    whatChanged:
      "By a 7–6 majority, the Court ruled Parliament can amend the Constitution, but CANNOT destroy its 'Basic Structure'—such as democracy, secularism, federalism, and judicial review.",
  },
  {
    id: "maneka",
    name: "Maneka Gandhi v. Union of India",
    year: "1978",
    coreTopic: "Article 21 & Fair Procedure",
    hook: "Can the government take away your liberty using any arbitrary law?",
    story:
      "The government impounded journalist Maneka Gandhi's passport 'in public interest' without giving her reasons or a chance to respond.",
    whatChanged:
      "The Supreme Court transformed Article 21 ('Right to Life and Personal Liberty'): any law taking away liberty must be 'fair, just, and reasonable'—linking Articles 14, 19, and 21 into a Golden Triangle.",
  },
  {
    id: "vishaka",
    name: "Vishaka v. State of Rajasthan",
    year: "1997",
    coreTopic: "Workplace Safety & Judicial Guidelines",
    hook: "What happens when Parliament hasn't passed a law yet to protect citizens?",
    story:
      "Following the brutal assault of social worker Bhanwari Devi in Rajasthan, women's groups filed a PIL highlighting the total absence of workplace sexual harassment laws.",
    whatChanged:
      "The Supreme Court laid down binding 'Vishaka Guidelines' to protect women at workplaces until Parliament finally enacted the POSH Act in 2013.",
  },
  {
    id: "shreya-singhal",
    name: "Shreya Singhal v. Union of India",
    year: "2015",
    coreTopic: "Online Free Speech (Article 19)",
    hook: "Can police arrest you for 'offensive' social media posts?",
    story:
      "After two young women in Maharashtra were arrested under Section 66A of the IT Act over a Facebook post questioning a city shutdown, law student Shreya Singhal challenged the law.",
    whatChanged:
      "The Supreme Court struck down Section 66A completely as vague and unconstitutional, drawing a clear line between peaceful discussion/advocacy and direct incitement to violence.",
  },
  {
    id: "puttaswamy",
    name: "Justice K.S. Puttaswamy (Retd.) v. Union of India",
    year: "2017",
    coreTopic: "Fundamental Right to Privacy",
    hook: "Is Privacy a Fundamental Right even though the word isn't written in the Constitution?",
    story:
      "Retired High Court judge Justice Puttaswamy challenged mandatory Aadhaar biometric collection, arguing citizens have a constitutional right to privacy.",
    whatChanged:
      "A unanimous 9-judge Supreme Court bench affirmed that the Right to Privacy is intrinsic to Article 21 (Life & Liberty)—paving the way for India's modern data protection law.",
  },
  {
    id: "navtej",
    name: "Navtej Singh Johar v. Union of India",
    year: "2018",
    coreTopic: "Dignity & Equality (Section 377)",
    hook: "Does constitutional morality override social prejudice?",
    story:
      "Petitioners challenged colonial-era Section 377 of the IPC, which criminalized consensual private relationships between adults of the same sex.",
    whatChanged:
      "The Supreme Court read down Section 377 to decriminalize consensual adult same-sex relationships, affirming dignity, privacy, and equality under Articles 14, 15, 19, and 21.",
  },
];

export interface ConstitutionArticleRef {
  article: string;
  part: string;
  title: string;
  plainSummary: string;
}

export const KEY_CONSTITUTION_ARTICLES: ConstitutionArticleRef[] = [
  { article: "Article 1", part: "Part I", title: "Name and territory of the Union", plainSummary: "India, that is Bharat, shall be a Union of States (a permanent union states cannot secede from)." },
  { article: "Article 13", part: "Part III", title: "Laws inconsistent with Fundamental Rights", plainSummary: "Any law made by the government that violates Fundamental Rights is void to that extent." },
  { article: "Article 14", part: "Part III", title: "Equality before law", plainSummary: "No person is above the law; equals must be treated equally without arbitrary discrimination." },
  { article: "Article 15", part: "Part III", title: "Prohibition of discrimination", plainSummary: "Bans State discrimination on religion, race, caste, sex, or place of birth." },
  { article: "Article 17", part: "Part III", title: "Abolition of Untouchability", plainSummary: "Untouchability is abolished and its practice in any form is a punishable offence." },
  { article: "Article 19", part: "Part III", title: "Six Fundamental Freedoms", plainSummary: "Protects free speech, peaceful assembly, associations, movement, residence, and profession (subject to reasonable limits)." },
  { article: "Article 21", part: "Part III", title: "Protection of life and personal liberty", plainSummary: "No person shall be deprived of life or liberty except according to fair, just, and reasonable procedure established by law." },
  { article: "Article 21A", part: "Part III", title: "Right to Education", plainSummary: "Free and compulsory education for all children aged 6 to 14 years." },
  { article: "Article 22", part: "Part III", title: "Protection against arrest and detention", plainSummary: "Right to know grounds of arrest, consult a lawyer, and appear before a Magistrate within 24 hours." },
  { article: "Article 25", part: "Part III", title: "Freedom of conscience and religion", plainSummary: "Every person is free to profess, practice, and propagate religion subject to public order, morality, and health." },
  { article: "Article 32", part: "Part III", title: "Remedies for enforcement of Rights", plainSummary: "Direct right to move the Supreme Court via Writs when Fundamental Rights are violated." },
  { article: "Article 39A", part: "Part IV (DPSP)", title: "Equal justice and free legal aid", plainSummary: "Directs the State to ensure nobody is denied justice due to poverty—leading to NALSA & Tele-Law." },
  { article: "Article 44", part: "Part IV (DPSP)", title: "Uniform Civil Code", plainSummary: "Directive Principle encouraging the State to endeavour toward uniform personal laws across India." },
  { article: "Article 51A", part: "Part IVA", title: "Fundamental Duties", plainSummary: "Lists 11 civic duties of every Indian citizen (respecting the Constitution, environment, public property, etc.)." },
  { article: "Article 74 & 75", part: "Part V", title: "Council of Ministers & PM", plainSummary: "Council of Ministers headed by the PM aids and advises the President and is collectively responsible to the Lok Sabha." },
  { article: "Article 110", part: "Part V", title: "Definition of Money Bills", plainSummary: "Defines tax/spending Bills that can only start in Lok Sabha and need only Lok Sabha's final approval." },
  { article: "Article 123", part: "Part V", title: "Ordinance-making power of President", plainSummary: "Allows temporary emergency laws when Parliament is not in session (must be approved within 6 weeks of reassembly)." },
  { article: "Article 141", part: "Part V", title: "Law declared by Supreme Court binding", plainSummary: "Every Supreme Court judgment is binding law for all courts throughout India." },
  { article: "Article 226", part: "Part VI", title: "Power of High Courts to issue Writs", plainSummary: "Allows citizens to petition High Courts for both Fundamental Rights and other legal rights." },
  { article: "Article 246 & 7th Sch.", part: "Part XI", title: "Union, State & Concurrent Lists", plainSummary: "Divides lawmaking topics between Parliament and State Assemblies." },
  { article: "Article 324", part: "Part XV", title: "Election Commission of India", plainSummary: "Creates an independent Election Commission to run free and fair elections." },
  { article: "Article 368", part: "Part XX", title: "Power to amend the Constitution", plainSummary: "Sets the procedure for amending the Constitution—subject to the Basic Structure Doctrine." },
];
