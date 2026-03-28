import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/dance.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    > 
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center max-w-4xl px-6 text-white">
        <p className="tracking-widest text-sm mb-4 opacity-90">
          भारतीय शास्त्रीय नृत्य
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Indian Classical
          <br />
          <span className="text-orange-400">
            Dance Classification System
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-200">
          An AI-powered platform to classify Indian classical dance forms,
          hand mudras, and postures using deep learning.
        </p>

        <div className="mt-10 flex justify-center gap-6 flex-wrap">
          {/* ✅ FIXED BUTTON */}
          <button
            onClick={() => navigate("/classify")}
            className="btn-primary"
          >
            Start Classifying
          </button>

          <button
            onClick={() => navigate("/signin")}
            className="btn-secondary bg-white/90"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
