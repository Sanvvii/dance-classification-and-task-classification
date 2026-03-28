import { useParams } from "react-router-dom";

type DanceDetail = {
  title: string;
  image: string;
  origin: string;
  history: string;
  features: string[];
  costume: string;
  music: string;
  greatPeople: string[];
  youtube: string;
  resources: string[];
};

const danceData: Record<string, DanceDetail> = {
  bharatanatyam: {
    title: "Bharatanatyam",
    image: "/images/bharatanatyam.jpg",
    origin: "Tamil Nadu",
    history:
      "Bharatanatyam is one of the oldest classical dance traditions of India. It originated in the temples of Tamil Nadu and was traditionally performed by Devadasis. Rooted in the Natya Shastra, it combines rhythm (nritta), expression (abhinaya), and drama (natya). In the 20th century, it was revived and reformed by pioneers like Rukmini Devi Arundale.",
    features: [
      "Strong geometric postures",
      "Sculptural poses",
      "Precise rhythmic footwork",
      "Expressive storytelling using mudras",
    ],
    costume:
      "Bright silk saree costume with temple jewelry and expressive makeup.",
    music: "Carnatic classical music",
    greatPeople: [
      "Rukmini Devi Arundale",
      "Balasaraswati",
      "Yamini Krishnamurthy",
      "Padma Subrahmanyam",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=bharatanatyam+beginner+tutorial",
    resources: [
      "Natya Shastra",
      "Abhinaya Darpana",
      "Kalakshetra Foundation",
    ],
  },
  kathak: {
    title: "Kathak",
    image: "/images/kathak.jpg",
    origin: "North India",
    history:
      "Kathak began as a storytelling tradition performed by Kathakars in temples. During Mughal rule, it absorbed Persian influences and evolved into a sophisticated court dance. It is known for spins (chakkars), intricate footwork, and rhythmic patterns.",
    features: [
      "Fast spins (chakkars)",
      "Complex footwork",
      "Expressive storytelling",
      "Lucknow and Jaipur gharanas",
    ],
    costume: "Anarkali-style costume for women; angarkha for men.",
    music: "Hindustani classical music",
    greatPeople: [
      "Birju Maharaj",
      "Sitara Devi",
      "Kumudini Lakhia",
      "Pandit Durga Lal",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=kathak+beginner+tutorial",
    resources: ["Kathak Kendra", "Lucknow Gharana", "Jaipur Gharana"],
  },
  kathakali: {
    title: "Kathakali",
    image: "/images/kathakali.jpg",
    origin: "Kerala",
    history:
      "Kathakali is a dramatic dance-drama tradition from Kerala developed in the 17th century. It presents stories from epics like the Mahabharata and Ramayana using elaborate makeup and costumes.",
    features: [
      "Elaborate face makeup",
      "Dramatic expressions",
      "Strong body movements",
      "Mythological storytelling",
    ],
    costume: "Heavy layered costume with detailed facial makeup.",
    music: "Traditional Kerala percussion and vocal music",
    greatPeople: [
      "Kalamandalam Gopi",
      "Kottakkal Sivaraman",
      "Guru Kunju Kurup",
      "Ramankutty Nair",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=kathakali+beginner+tutorial",
    resources: [
      "Kerala Kalamandalam",
      "Kathakali Manuals",
      "Indian Theatre Studies",
    ],
  },

  kuchipudi: {
    title: "Kuchipudi",
    image: "/images/kuchipudi.jpg",
    origin: "Andhra Pradesh",
    history:
      "Kuchipudi originated in the village of Kuchipudi in Andhra Pradesh. It was traditionally performed by male Brahmin troupes. It blends graceful movements with expressive storytelling.",
    features: [
      "Graceful movements",
      "Expressive drama",
      "Tarangam performance on brass plate",
      "Combination of dance and dialogue",
    ],
    costume: "Similar to Bharatanatyam but lighter and flowing.",
    music: "Carnatic music",
    greatPeople: [
      "Vempati Chinna Satyam",
      "Raja Reddy",
      "Yamini Krishnamurthy",
      "Sobha Naidu",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=kuchipudi+beginner+tutorial",
    resources: [
      "Siddhendra Yogi tradition",
      "Kuchipudi Art Academy",
      "Classical Dance Texts",
    ],
  },

  manipuri: {
    title: "Manipuri",
    image: "/images/manipuri.jpg",
    origin: "Manipur",
    history:
      "Manipuri is a devotional dance form inspired by Radha-Krishna themes. It developed in the northeastern state of Manipur and is known for its soft, flowing movements.",
    features: [
      "Gentle movements",
      "Circular patterns",
      "Spiritual themes",
      "Minimal facial exaggeration",
    ],
    costume: "Women wear cylindrical skirt (kumil); men wear dhoti.",
    music: "Traditional Manipuri music",
    greatPeople: [
      "Guru Bipin Singh",
      "Darshana Jhaveri",
      "Rita Devi",
      "Rajkumar Singhajit Singh",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=manipuri+dance+tutorial",
    resources: ["Govindaji Temple traditions", "Manipuri Dance Academy"],
  },

  mohiniyattam: {
    title: "Mohiniyattam",
    image: "/images/mohiniyattam.jpg",
    origin: "Kerala",
    history:
      "Mohiniyattam is a feminine classical dance from Kerala inspired by the mythological enchantress Mohini. It emphasizes graceful swaying movements.",
    features: [
      "Circular movements",
      "Graceful expressions",
      "Soft footwork",
      "Feminine elegance",
    ],
    costume: "White and gold Kerala saree costume.",
    music: "Carnatic-based Sopana music",
    greatPeople: [
      "Kalamandalam Kalyanikutty Amma",
      "Kanak Rele",
      "Bharati Shivaji",
      "Sunanda Nair",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=mohiniyattam+tutorial",
    resources: ["Kerala Kalamandalam", "Mohiniyattam manuals"],
  },

  odissi: {
    title: "Odissi",
    image: "/images/odissi.jpg",
    origin: "Odisha",
    history:
      "Odissi originated in the temples of Odisha and is known for its Tribhangi posture. It was performed by Maharis in temples and later revived in the 20th century.",
    features: [
      "Tribhangi posture",
      "Fluid torso movement",
      "Temple sculptures influence",
      "Expressive storytelling",
    ],
    costume: "Silk saree with silver jewelry.",
    music: "Odissi classical music",
    greatPeople: [
      "Kelucharan Mohapatra",
      "Sonal Mansingh",
      "Sanjukta Panigrahi",
      "Guru Mayadhar Raut",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=odissi+dance+tutorial",
    resources: ["Odissi Research Centre", "Mahari tradition"],
  },

  sattriya: {
    title: "Sattriya",
    image: "/images/sattriya.jpg",
    origin: "Assam",
    history:
      "Sattriya was introduced by Srimanta Sankardev in Assam as part of Vaishnavite monasteries (Sattras). It became recognized as a classical dance form in 2000.",
    features: [
      "Devotional themes",
      "Monastic origins",
      "Rhythmic patterns",
      "Expressive drama",
    ],
    costume: "Traditional Assamese silk costumes.",
    music: "Borgeet devotional music",
    greatPeople: [
      "Srimanta Sankardev",
      "Jatin Goswami",
      "Indira P.P. Bora",
      "Ananda Mohan Bhagawati",
    ],
    youtube:
      "https://www.youtube.com/results?search_query=sattriya+dance+tutorial",
    resources: ["Sattras of Assam", "Borgeet compositions"],
  },
};

export default function DanceDetails() {
  const { name } = useParams();
  const key = (name ?? "").toLowerCase();
  const dance = danceData[key];
  const backgroundImage =
    key === "bharatanatyam" ? "/images/bharatanatyam-bg.jpg" : dance?.image;

  if (!dance) {
    return <div className="min-h-screen px-16 py-20">Dance not found</div>;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-20 bg-animate"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-[#7A2E0E]/85" />

      <div className="relative z-10 px-6 md:px-16 py-20 text-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <section>
            <h1 className="text-5xl font-serif mb-3">{dance.title}</h1>
            <p className="text-xl text-amber-200">Origin: {dance.origin}</p>
            <p className="max-w-4xl text-lg leading-8 mt-6">{dance.history}</p>
          </section>

          <section className="bg-white/10 backdrop-blur-sm rounded-2xl border border-amber-300/30 p-7">
            <h2 className="text-2xl font-semibold">Key Features</h2>
            <ul className="list-disc ml-6 mt-3 space-y-1">
              {dance.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section className="bg-white/10 backdrop-blur-sm rounded-2xl border border-amber-300/30 p-7">
            <h2 className="text-2xl font-semibold">Costume & Music</h2>
            <p className="mt-3"><span className="font-semibold">Costume:</span> {dance.costume}</p>
            <p className="mt-2"><span className="font-semibold">Music:</span> {dance.music}</p>
          </section>

          <section className="bg-white/10 backdrop-blur-sm rounded-2xl border border-amber-300/30 p-7">
            <h2 className="text-2xl font-semibold">Great Personalities</h2>
            <ul className="list-disc ml-6 mt-3 space-y-1">
              {dance.greatPeople.map((person) => (
                <li key={person}>{person}</li>
              ))}
            </ul>
          </section>

          <section className="bg-white/10 backdrop-blur-sm rounded-2xl border border-amber-300/30 p-7">
            <h2 className="text-2xl font-semibold">Learn on YouTube</h2>
            <a
              href={dance.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 text-amber-200 underline"
            >
              Watch Tutorials
            </a>
          </section>

          <section className="bg-white/10 backdrop-blur-sm rounded-2xl border border-amber-300/30 p-7">
            <h2 className="text-2xl font-semibold">Resources</h2>
            <ul className="list-disc ml-6 mt-3 space-y-1">
              {dance.resources.map((resource) => (
                <li key={resource}>{resource}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
