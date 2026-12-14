export interface InstitutionPhoto {
  id: string;
  src: string;
  title: string;
  location: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const INSTITUTION_PHOTOS = {
  newParliament: {
    id: "newParliament",
    src: `${BASE_PATH}/images/institutions/new-parliament.jpg`,
    title: "New Parliament Building (Sansad Bhavan)",
    location: "New Delhi • Active since Sept 19, 2023",
    alt: "Exterior view of the triangular New Parliament Building in New Delhi",
    caption:
      "India's triangular New Parliament Building, inaugurated in May 2023 and used for all official parliamentary sessions since September 19, 2023.",
    credit: "Ministry of Parliamentary Affairs, Govt. of India",
    license: "GODL-India",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Glimpses_of_the_new_Parliament_Building,_in_New_Delhi_(2).jpg",
  },
  newAndOldParliament: {
    id: "newAndOldParliament",
    src: `${BASE_PATH}/images/institutions/new-and-old-parliament.jpg`,
    title: "New Parliament & Samvidhan Sadan Side-by-Side",
    location: "Central Vista, New Delhi",
    alt: "Aerial side view showing the triangular New Parliament Building next to the circular Samvidhan Sadan",
    caption:
      "Both buildings stand side by side: the triangular New Parliament handles live lawmaking, while the historic circular building (renamed Samvidhan Sadan) is preserved as heritage.",
    credit: "HCP Architecture & Urbanism",
    license: "CC0 (Public Domain)",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Side_view_of_the_New_%26_Old_Parliament.jpg",
  },
  lokSabhaChamber: {
    id: "lokSabhaChamber",
    src: `${BASE_PATH}/images/institutions/lok-sabha-chamber.jpg`,
    title: "Lok Sabha Chamber (House of the People)",
    location: "New Parliament Building, New Delhi",
    alt: "Inside view of the Peacock-themed Lok Sabha chamber with green carpets and tiered seating",
    caption:
      "Designed with a National Bird (Peacock) theme and green carpet, the Lok Sabha chamber seats up to 888 Members of Parliament (MPs) directly elected by citizens.",
    credit: "Ministry of Parliamentary Affairs, Govt. of India",
    license: "GODL-India",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Inside_view_of_Lok_Sabha_chamber_in_New_Parliament_building.jpg",
  },
  rajyaSabhaChamber: {
    id: "rajyaSabhaChamber",
    src: `${BASE_PATH}/images/institutions/rajya-sabha-chamber.jpg`,
    title: "Rajya Sabha Chamber (Council of States)",
    location: "New Parliament Building, New Delhi",
    alt: "Inside view of the Lotus-themed Rajya Sabha chamber with red carpets and semi-circular seating",
    caption:
      "Designed with a National Flower (Lotus) theme and red carpet, the Rajya Sabha chamber seats up to 384 MPs who represent India's States and Union Territories.",
    credit: "Ministry of Parliamentary Affairs, Govt. of India",
    license: "GODL-India",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:New_Rajya_Sabha_chamber_in_the_New_Parliament_building.jpg",
  },
  vidhanaSoudha: {
    id: "vidhanaSoudha",
    src: `${BASE_PATH}/images/institutions/vidhana-soudha.jpg`,
    title: "Vidhana Soudha (A State Legislature Example)",
    location: "Bengaluru, Karnataka",
    alt: "Illuminated facade of Vidhana Soudha, seat of the Karnataka State Legislature",
    caption:
      "MLAs do not sit in Delhi—each State has its own Legislative Assembly (Vidhan Sabha) in the state capital, such as Karnataka's Vidhana Soudha.",
    credit: "Yashaswi.jayakumar",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lighting_of_Vidhana_Soudha.jpg",
  },
  rashtrapatiBhavan: {
    id: "rashtrapatiBhavan",
    src: `${BASE_PATH}/images/institutions/rashtrapati-bhavan.jpg`,
    title: "Rashtrapati Bhavan (Official Residence of the President)",
    location: "Raisina Hill, New Delhi",
    alt: "Front facade of Rashtrapati Bhavan in New Delhi",
    caption:
      "The President of India is the constitutional Head of the Executive and formal part of Parliament—every Bill needs Presidential assent to become law.",
    credit: "Tamjeed Ahmed",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Rashrapati_Bhavan_in_September_2024.jpg",
  },
  supremeCourt: {
    id: "supremeCourt",
    src: `${BASE_PATH}/images/institutions/supreme-court.jpg`,
    title: "Supreme Court of India",
    location: "Tilak Marg, New Delhi",
    alt: "Central dome and colonnade of the Supreme Court of India in New Delhi",
    caption:
      "India's highest constitutional court and final interpreter of the law. Its rulings bind every court across the country.",
    credit: "Legaleagle86",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Supreme_Court_of_India_-_200705_(cropped).jpg",
  },
  constituentAssembly: {
    id: "constituentAssembly",
    src: `${BASE_PATH}/images/institutions/constituent-assembly-1950.jpg`,
    title: "Constituent Assembly of India (1950)",
    location: "Central Hall, Samvidhan Sadan, New Delhi",
    alt: "Archival photograph of the Constituent Assembly of India meeting in 1950",
    caption:
      "Inside what is now Samvidhan Sadan, 299 elected representatives debated for nearly 3 years (1946–1949) to draft the Constitution of India.",
    credit: "Archival Photograph / Wikimedia Commons",
    license: "Public Domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:A_Constituent_Assembly_of_India_meeting_in_1950.jpg",
  },
} as const satisfies Record<string, InstitutionPhoto>;

export type InstitutionPhotoKey = keyof typeof INSTITUTION_PHOTOS;
