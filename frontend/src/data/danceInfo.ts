export type DanceArtist = {
  name: string;
  description: string;
  birth: string;
  achievements: string[];
  image: string;
};

export type DanceInfo = {
  name: string;
  origin: string;
  history: string;
  artists: DanceArtist[];
  images: string[];
};

export const danceInfo: Record<string, DanceInfo> = {
  bharatanatyam: {
    name: "Bharatanatyam",
    origin: "Tamil Nadu",
    history:
      "Bharatanatyam is among the oldest Indian classical dance forms, rooted in temple traditions of Tamil Nadu. It was historically performed by Devadasis and later revived as a major stage art in the 20th century.",
    artists: [
      {
        name: "Rukmini Devi Arundale",
        description:
          "A key figure in the modern revival of Bharatanatyam who founded Kalakshetra and helped formalize the stage repertoire for global audiences.",
        birth: "1904–1986",
        achievements: [
          "Founded Kalakshetra Foundation in 1936",
          "Revived and institutionalized Bharatanatyam training",
          "Padma Bhushan (1956)",
        ],
        image: "/images/Rukmini Devi Arundale.jpg",
      },
      {
        name: "T. Balasaraswati",
        description:
          "Celebrated for her depth of abhinaya, nuanced interpretation of padams, and mastery of expressive storytelling.",
        birth: "1918–1984",
        achievements: [
          "Revered for abhinaya and padam interpretation",
          "Sangeet Natak Akademi Award (1962)",
          "Padma Bhushan (1977)",
        ],
        image: "/images/Balasaraswati.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  kathak: {
    name: "Kathak",
    origin: "North India",
    history:
      "Kathak evolved from storytelling traditions and later flourished in royal courts, incorporating intricate footwork, spins, and rhythmic complexity.",
    artists: [
      {
        name: "Pandit Birju Maharaj",
        description:
          "A legendary Kathak maestro from the Lucknow gharana, renowned for grace, rhythmic brilliance, and expressive abhinaya.",
        birth: "1938–2022",
        achievements: [
          "Leading exponent of the Lucknow gharana",
          "Padma Vibhushan (1986)",
          "Sangeet Natak Akademi Award (1964)",
        ],
        image: "/images/Pandit Birju Maharaj.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  kathakali: {
    name: "Kathakali",
    origin: "Kerala",
    history:
      "Kathakali is a classical dance-drama known for elaborate costumes, bold makeup, and expressive facial work rooted in epic storytelling.",
    artists: [
      {
        name: "Kalamandalam Gopi",
        description:
          "One of the most acclaimed Kathakali artists, famed for his powerful character roles and expressive facial technique.",
        birth: "1937–2024",
        achievements: [
          "Renowned for roles like Bhima and Duryodhana",
          "Padma Bhushan (2011)",
          "Sangeet Natak Akademi Award (1986)",
        ],
        image: "/images/Kalamandalam Gopi.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  kuchipudi: {
    name: "Kuchipudi",
    origin: "Andhra Pradesh",
    history:
      "Kuchipudi blends dance and drama, featuring brisk movements, expressive storytelling, and lyrical grace.",
    artists: [
      {
        name: "Vempati Chinna Satyam",
        description:
          "A pioneer who systematized the modern Kuchipudi repertoire and trained generations of performers.",
        birth: "1929–2012",
        achievements: [
          "Codified modern Kuchipudi technique and repertoire",
          "Padma Bhushan (2009)",
          "Sangeet Natak Akademi Award (1967)",
        ],
        image: "/images/Vempati Chinna Satyam.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  manipuri: {
    name: "Manipuri",
    origin: "Manipur",
    history:
      "Manipuri is known for its devotional themes, soft fluid movements, and lyrical expressions inspired by Radha-Krishna legends.",
    artists: [
      {
        name: "Guru Bipin Singh",
        description:
          "Instrumental in popularizing Manipuri on the national stage and codifying its classical presentation.",
        birth: "1918–2000",
        achievements: [
          "Popularized Manipuri beyond Manipur",
          "Padma Shri (1972)",
          "Sangeet Natak Akademi Award (1963)",
        ],
        image: "/images/gurubipinsingh.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  mohiniyattam: {
    name: "Mohiniyattam",
    origin: "Kerala",
    history:
      "Mohiniyattam emphasizes graceful, circular movements and gentle expressions, traditionally performed by women.",
    artists: [
      {
        name: "Kalamandalam Kalyanikutty Amma",
        description:
          "A revered Mohiniyattam artist and teacher who shaped its modern pedagogy and performance style.",
        birth: "1915–1999",
        achievements: [
          "Key architect of modern Mohiniyattam training",
          "Padma Shri (1992)",
          "Sangeet Natak Akademi Award (1984)",
        ],
        image: "/images/Kalamandalam Kalyanikutty Amma.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  odissi: {
    name: "Odissi",
    origin: "Odisha",
    history:
      "Odissi has deep roots in temple traditions and sculptures, known for tribhangi posture and lyrical grace.",
    artists: [
      {
        name: "Kelucharan Mohapatra",
        description:
          "A pioneer who revived Odissi, expanded its technique, and shaped its modern repertoire and training.",
        birth: "1926–2004",
        achievements: [
          "Revived and systematized Odissi technique",
          "Padma Vibhushan (2000)",
          "Sangeet Natak Akademi Award (1966)",
        ],
        image: "/images/Kelucharan Mohapatra.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },

  sattriya: {
    name: "Sattriya",
    origin: "Assam",
    history:
      "Sattriya emerged from Vaishnav monastic traditions and is characterized by devotional narratives and rhythmic precision.",
    artists: [
      {
        name: "Guru Jatin Goswami",
        description:
          "Known for preserving and popularizing Sattriya as a classical form and mentoring many leading artists.",
        birth: "1933–2020",
        achievements: [
          "Promoted Sattriya as a classical dance form",
          "Padma Shri (2004)",
          "Sangeet Natak Akademi Award (1999)",
        ],
        image: "/images/Jatin Goswami.jpg",
      },
    ],
    images: ["/images/dance.jpeg", "/images/dance1.jpeg"],
  },
};
