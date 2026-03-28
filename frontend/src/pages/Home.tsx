import Hero from "../components/Hero";
import { dances } from "../data/dances";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* 🔥 Hero Section */}
      <Hero />

      {/* 🩰 Dance Forms Section */}
      <section className="py-16 px-8 bg-orange-50">
        <h2 className="text-4xl font-bold text-center mb-4">
          Indian Classical Dance Forms
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Explore the rich heritage of Indian classical dances used in our dataset
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dances.map((dance) => (
            <div
              key={dance.id}
              className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 transition"
            >
              <h3 className="text-xl font-semibold mb-1">
                {dance.name}
              </h3>

              <span className="text-sm text-orange-600 font-medium">
                {dance.origin}
              </span>

              <p className="text-gray-600 mt-3 text-sm">
                {dance.description}
              </p>

              <div className="mt-5 flex justify-between gap-3">
                <button
                  onClick={() => navigate(`/dance/${dance.name.toLowerCase()}`)}
                  className="border-2 border-orange-400 text-orange-500 px-3 py-2 rounded-lg text-sm hover:bg-orange-100"
                >
                  Learn More
                </button>

                <button
                  onClick={() => navigate("/classify")}
                  className="bg-orange-400 text-white px-3 py-2 rounded-lg text-sm hover:bg-orange-500"
                >
                  Classify
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
