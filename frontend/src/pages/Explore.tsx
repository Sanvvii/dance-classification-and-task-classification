import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Data for the 8 classical Indian dances
const dances = [
  {
    id: "bharatanatyam",
    name: "Bharatanatyam",
    origin: "Tamil Nadu",
    description: "One of the oldest classical dance forms, known for its purity of line, clarity of expression, and sculptural poses. It originated in the temples of Tamil Nadu and was performed by devadasis.",
    image: "/images/bharatanatyam.jpg",
    features: ["Pure dance (Nritta)", "Expression (Nritya)", "Storytelling (Natya)", "Intricate footwork", "Hand gestures (Mudras)"],
    colors: "from-rose-500 to-orange-500"
  },
  {
    id: "kathak",
    name: "Kathak",
    origin: "Northern India",
    description: "Evolving from traveling bards, Kathak is known for its fast-footwork (tatkar), spins (chakkar), and graceful storytelling. It blends Hindu and Mughal influences.",
    image: "/images/Kathak.jpg",
    features: ["Footwork (Tatkar)", "Spins (Chakkar)", "Storytelling", "Dramatic expressions", "Rhythmic patterns"],
    colors: "from-purple-500 to-pink-500"
  },
  {
    id: "kuchipudi",
    name: "Kuchipudi",
    origin: "Andhra Pradesh",
    description: "Originating from Andhra Pradesh, Kuchipudi combines dance, drama, and music. It's known for its fluid movements, vocalizing, and the unique Tarangam technique of dancing on a brass plate.",
    image: "/images/Kuchipudi.jpg",
    features: ["Dance drama", "Tarangam (plate dance)", "Fluid movements", "Acrobatic skills", "Singing while dancing"],
    colors: "from-green-500 to-teal-500"
  },
  {
    id: "odissi",
    name: "Odissi",
    origin: "Odisha",
    description: "One of the oldest surviving classical dances, Odissi is known for its Tribhangi (three-bend) posture, graceful movements, and sculptural poses depicting Hindu myths.",
    image: "/images/Odissi.jpg",
    features: ["Tribhangi posture", "Sculptural poses", "Fluid movements", "Devotional themes", "Ornate jewelry"],
    colors: "from-yellow-500 to-amber-500"
  },
  {
    id: "kathakali",
    name: "Kathakali",
    origin: "Kerala",
    description: "A highly stylized classical dance-drama known for its elaborate makeup, costumes, and dramatic storytelling. It combines dance, music, and acting to depict epics.",
    image: "/images/Kathakali.jpg",
    features: ["Elaborate makeup", "Dramatic storytelling", "Eye expressions", "Colorful costumes", "Rigorous training"],
    colors: "from-red-500 to-rose-600"
  },
  {
    id: "mohiniyattam",
    name: "Mohiniyattam",
    origin: "Kerala",
    description: "Known as the 'dance of the enchantress', Mohiniyattam is characterized by graceful, swaying movements, subtle expressions, and a distinctive costume with gold ornaments.",
    image: "/images/Mohiniyattam.jpg",
    features: ["Graceful swaying", "Subtle expressions", "Gold ornaments", "White and gold costume", "Lasya (grace)"],
    colors: "from-amber-500 to-yellow-400"
  },
  {
    id: "manipuri",
    name: "Manipuri",
    origin: "Manipur",
    description: "Known for its gentle, graceful movements and devotional theme. Manipuri features the famous Ras Leela - a circular dance depicting Lord Krishna's love for Radha.",
    image: "/images/Manipuri.jpg",
    features: ["Ras Leela", "Gentle movements", "Cymbals (Manjira)", "Devotional theme", "Colorful costumes"],
    colors: "from-pink-500 to-rose-400"
  },
  {
    id: "sattriya",
    name: "Sattriya",
    origin: "Assam",
    description: "Founded by Srimanta Sankaradeva in the 15th century, Sattriya is performed in Sattra (monasteries). It's known for its devotional character and rhythmic movements.",
    image: "/images/Sattriya.jpg",
    features: ["Monastic tradition", "Devotional dance", "Cymbals (Khol)", "White and gold attire", "Rhythmic complexity"],
    colors: "from-blue-500 to-cyan-400"
  }
];

export default function Explore() {
  const navigate = useNavigate();

  return (
    <div 
      className="min-h-screen pt-24 pb-12 px-6"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(139, 69, 19, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(218, 165, 32, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(75, 0, 130, 0.08) 0%, transparent 70%),
          linear-gradient(180deg, #1a0a00 0%, #2d1810 100%)
        `
      }}
    >
      {/* Decorative Header */}
      <div className="text-center mb-12">
        <div className="inline-block relative">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>
          <h1 
            className="text-5xl font-bold text-orange-400 px-8 py-4" 
            style={{ fontFamily: 'serif', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            Which Dance Do You Want to Explore?
          </h1>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>
        </div>
        <p className="text-orange-200/70 mt-4 text-lg max-w-2xl mx-auto">
          Discover the rich heritage of India's 8 classical dance forms
        </p>
      </div>

      {/* Dance Cards Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {dances.map((dance, index) => (
          <motion.div
            key={dance.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl cursor-pointer"
            onClick={() => navigate(`/dance/${dance.id}`)}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${dance.colors} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
            
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={dance.image} 
                alt={dance.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/dance-hero.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative p-5 bg-black/40 backdrop-blur-sm border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium text-orange-300 bg-orange-900/50 px-2 py-1 rounded-full">
                  {dance.origin}
                </span>
              </div>
              
              <h2 
                className="text-2xl font-bold text-orange-100 mb-2" 
                style={{ fontFamily: 'serif' }}
              >
                {dance.name}
              </h2>
              
              <p className="text-orange-200/70 text-sm line-clamp-2 mb-3">
                {dance.description}
              </p>

              {/* Features Preview */}
              <div className="flex flex-wrap gap-1">
                {dance.features.slice(0, 3).map((feature, i) => (
                  <span 
                    key={i} 
                    className="text-xs text-orange-200/60 bg-white/5 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Explore Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-orange-400 text-sm font-medium group-hover:underline">
                  Explore Now
                </span>
                <span className="text-orange-400 transform group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>

            {/* Hover Border Effect */}
            <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/50 rounded-2xl transition-all duration-300"></div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Info */}
      <div className="max-w-4xl mx-auto mt-16 text-center">
        <div className="bg-gradient-to-r from-orange-900/30 to-amber-900/30 rounded-2xl p-8 border border-orange-500/20">
          <h3 className="text-2xl font-bold text-orange-300 mb-4" style={{ fontFamily: 'serif' }}>
            About Indian Classical Dances
          </h3>
          <p className="text-orange-200/70 leading-relaxed">
            The 8 classical dances of India - <span className="text-orange-400">Bharatanatyam, Kathak, Kuchipudi, Odissi, Kathakali, Mohiniyattam, Manipuri, and Sattriya</span> - are recognized by the Sangeet Natak Akademi. Each dance form has its own distinct style, history, and cultural significance, representing the rich cultural heritage of different regions of India.
          </p>
        </div>
      </div>
    </div>
  );
}

