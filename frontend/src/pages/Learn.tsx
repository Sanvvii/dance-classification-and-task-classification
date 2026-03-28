import { useState } from "react";
import { legends } from "../data/legends";
import { motion } from "framer-motion";

type Legend = (typeof legends)[number];

export default function Learn() {
  const [selected, setSelected] = useState<Legend | null>(null);

  return (
    <div className="min-h-screen pt-32 px-10 text-white">
      <h1 className="text-6xl font-bold text-center mb-20 gold-text">
        Legends of Indian Classical Dance
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {legends.map((legend) => (
          <motion.div
            key={legend.id}
            whileHover={{ scale: 1.08 }}
            className="cursor-pointer bg-black/40 backdrop-blur-lg p-6 rounded-3xl shadow-2xl border border-yellow-700"
            onClick={() => setSelected(legend)}
          >
            <img
              src={legend.image}
              alt={legend.name}
              className="w-full h-56 object-cover rounded-2xl mx-auto mb-6 border-2 border-yellow-500/80 shadow-lg"
            />

            <h2 className="text-xl font-bold text-center gold-text">
              {legend.name}
            </h2>

            <p className="text-center text-yellow-400 mt-2">{legend.dance}</p>
          </motion.div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center px-6 z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1b0e05] text-white max-w-2xl p-10 rounded-3xl border border-yellow-600 shadow-2xl relative"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-6 text-2xl text-yellow-400"
              aria-label="Close details"
            >
              X
            </button>

            <img
              src={selected.image}
              alt={selected.name}
              className="w-64 h-80 rounded-2xl mx-auto mb-6 border-2 border-yellow-500 object-cover"
            />

            <h2 className="text-3xl font-bold text-center gold-text mb-2">
              {selected.name}
            </h2>

            <p className="text-center text-yellow-400 mb-4">{selected.dance}</p>

            <p className="mb-3">
              <strong>Birth:</strong> {selected.birth}
            </p>

            <p className="mb-3">
              <strong>Awards:</strong> {selected.awards}
            </p>

            <p className="mb-3">
              <strong>Achievements:</strong> {selected.achievements}
            </p>

            <p>
              <strong>Contribution:</strong> {selected.contribution}
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
