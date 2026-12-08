export interface WeddingEvent {
  id: string;
  name: string;
  kumaoniSubtitle: string;
  dateLabel: string;
  timeLabel: string;
  isoTimestamp: string;
  endIsoTimestamp: string;
  venue: string;
  address: string;
  attire: string;
  culturalNote: string;
  accentColor: "geru" | "haldi" | "mehandi" | "buransh" | "saffron" | "midnight";
}

export const WEDDING_CONFIG = {
  brandTitle: "EK PAHADI KAHANI",
  heroTagline: "A Journey Through Love, Legacy & Kumaoni Traditions",
  devanagariTitle: "एक पहाड़ी कहानी",
  couple: {
    groom: {
      firstName: "Aayush",
      lastName: "Joshi",
      fullName: "Aayush Joshi",
      family: "Joshi Family",
      grandparentsLine:
        "Grandson of Late Shri Prem Chandra Joshi & Late Smt. Champa Joshi",
      parentsPlaceholder:
        "Son of Late Shri Rajeev Joshi & Smt. Kunjan Joshi",
    },
    bride: {
      firstName: "Pooja",
      lastName: "Pathak",
      fullName: "Pooja Pathak",
      family: "Pathak Family",
      parentsPlaceholder:
        "Daughter of Shri N.C. Pathak & Smt. Deepa Pathak",
    },
  },
  familiesDisplay: "Joshi & Pathak Families",
  weddingDatesDisplay: "25 – 29 January 2027",
  locationDisplay: "Kathgodam, Uttarakhand",
  contacts: [
    {
      label: "Family Contact I",
      name: "Joshi & Pathak Hospitality Desk",
      phone: "9410334500",
    },
    {
      label: "Family Contact II",
      name: "Travel & Guest Coordination",
      phone: "7310783379",
    },
  ],
  countdown: {
    timezone: "Asia/Kolkata",
    // First event: Swal Pathai — 25 January 2027, 11:00 AM IST
    swalPathaiTargetIso: "2027-01-25T11:00:00+05:30",
    // Final event: Reception — 29 January 2027, 6:00 PM IST
    receptionTargetIso: "2027-01-29T18:00:00+05:30",
    messages: {
      celebrating: "THE CELEBRATIONS HAVE BEGUN!",
      forever: "THE JOURNEY TO FOREVER HAS BEGUN!",
    },
  },
  photos: [
    {
      id: "golden-drape",
      src: "/photos/1000199779.jpg",
      alt: "Aayush and Pooja holding hands against warm golden drapes",
      caption: "Where quiet promises met golden light",
      chapter: "Chapter I",
      aspect: "landscape" as const,
    },
    {
      id: "twilight-embrace",
      src: "/photos/1000199783.jpg",
      alt: "Aayush and Pooja in an intimate twilight studio portrait",
      caption: "Two families, one rhythm of the hills",
      chapter: "Chapter II",
      aspect: "portrait" as const,
    },
    {
      id: "candlelight-smile",
      src: "/photos/1000207572.jpg",
      alt: "Aayush and Pooja sharing a joyful smile framed by warm candlelight",
      caption: "Warmth and laughter in golden candlelight",
      chapter: "The Bond",
      aspect: "landscape" as const,
    },
    {
      id: "evening-walk",
      src: "/photos/1000207567.jpg",
      alt: "Aayush and Pooja walking hand in hand under the night sky",
      caption: "Laughter echoing beneath the Kathgodam stars",
      chapter: "Celebrations",
      aspect: "portrait" as const,
    },
    {
      id: "henna-promise",
      src: "/photos/1000207573.jpg",
      alt: "Close-up of Aayush holding Pooja's henna-adorned hand with engagement ring",
      caption: "Henna, gold, and a promise for lifetimes",
      chapter: "Rituals",
      aspect: "landscape" as const,
    },
    {
      id: "regal-portrait",
      src: "/photos/1000207568.jpg",
      alt: "Aayush seated beside Pooja in a timeless formal studio portrait",
      caption: "Stepping toward forever, rooted in Kumaon",
      chapter: "The Invitation",
      aspect: "portrait" as const,
    },
  ],
  events: [
    {
      id: "swal-pathai",
      name: "Swal Pathai",
      kumaoniSubtitle: "स्वाल पथाई • Sacred Threshold Welcome",
      dateLabel: "Monday, 25 January 2027",
      timeLabel: "11:00 AM IST",
      isoTimestamp: "2027-01-25T11:00:00+05:30",
      endIsoTimestamp: "2027-01-25T15:00:00+05:30",
      venue: "Joshi Bhawan",
      address: "Opposite Gurudwara, Nainital Road, Kathgodam",
      attire: "Kumaoni Traditional / Warm Ivory & Geru Accents",
      culturalNote:
        "The auspicious threshold ceremony where freshly prepared swals, Aipan patterns, and ancestral blessings open the wedding week.",
      accentColor: "geru",
    },
    {
      id: "haldi",
      name: "Haldi",
      kumaoniSubtitle: "हल्दी • Golden Mountain Morning",
      dateLabel: "Tuesday, 26 January 2027",
      timeLabel: "10:00 AM IST",
      isoTimestamp: "2027-01-26T10:00:00+05:30",
      endIsoTimestamp: "2027-01-26T14:00:00+05:30",
      venue: "Madubhan Banquet Hall",
      address: "Kathgodam, Uttarakhand",
      attire: "Sunlit Marigold, Mustard & Ivory Woolens",
      culturalNote:
        "Sunlit turmeric blessings, folk mangal geet sung by elders, and fragrant cedar breezes in the winter morning.",
      accentColor: "haldi",
    },
    {
      id: "mehandi",
      name: "Mehandi",
      kumaoniSubtitle: "मेहंदी • Henna & Pahadi Melodies",
      dateLabel: "Tuesday, 26 January 2027",
      timeLabel: "5:00 PM IST",
      isoTimestamp: "2027-01-26T17:00:00+05:30",
      endIsoTimestamp: "2027-01-26T21:30:00+05:30",
      venue: "Madubhan Banquet Hall",
      address: "Kathgodam, Uttarakhand",
      attire: "Emerald Pine, Olive & Pichora Saffron",
      culturalNote:
        "Intricate henna motifs inspired by Aipan geometry and Buransh blossoms, accompanied by warm kahwa and acoustic Pahadi folk.",
      accentColor: "mehandi",
    },
    {
      id: "baraat",
      name: "Baraat",
      kumaoniSubtitle: "बरात • Chholiya & Dhol-Damau Procession",
      dateLabel: "Wednesday, 27 January 2027",
      timeLabel: "5:00 PM IST",
      isoTimestamp: "2027-01-27T17:00:00+05:30",
      endIsoTimestamp: "2027-01-27T23:00:00+05:30",
      venue: "Tirupati Banquet Hall",
      address: "Kathgodam, Uttarakhand",
      attire: "Regal Pahadi Velvet, Bandhgala & Rangwali Pichora",
      culturalNote:
        "Thunderous Dhol-Damau beats, spinning Chholiya dancers in swirling white chogas, and the sacred union of Joshi & Pathak.",
      accentColor: "buransh",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      kumaoniSubtitle: "संगीत • Twilight Songs of the Hills",
      dateLabel: "Thursday, 28 January 2027",
      timeLabel: "3:00 PM IST",
      isoTimestamp: "2027-01-28T15:00:00+05:30",
      endIsoTimestamp: "2027-01-28T22:00:00+05:30",
      venue: "Vatika Banquet Hall",
      address: "Kathgodam, Uttarakhand",
      attire: "Jewel Tones, Shimmer & Warm Pashmina Shawls",
      culturalNote:
        "From classic Kumaoni Jhora rhythms to late-evening family choreography as both clans celebrate as one.",
      accentColor: "saffron",
    },
    {
      id: "reception",
      name: "Reception",
      kumaoniSubtitle: "आशीर्वाद समारोह • Grand Evening Finale",
      dateLabel: "Friday, 29 January 2027",
      timeLabel: "6:00 PM IST",
      isoTimestamp: "2027-01-29T18:00:00+05:30",
      endIsoTimestamp: "2027-01-29T23:00:00+05:30",
      venue: "Vatika Banquet Hall",
      address: "Kathgodam, Uttarakhand",
      attire: "Formal Evening Indian / Black Tie & Heritage Weaves",
      culturalNote:
        "An intimate candlelight feast beneath the foothills, raising a toast to Aayush & Pooja as their journey to forever begins.",
      accentColor: "midnight",
    },
  ] satisfies WeddingEvent[],
} as const;
