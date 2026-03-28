import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

type Mode = "dance" | "mudra" | "posture" | "auto";

const Dance = () => {
  const { user } = useAuth();
  const [mode, setMode] = useState<Mode>("dance");
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const titles = {
    dance: "Dance Classification",
    mudra: "Mudra Classification",
    posture: "Posture Classification",
    auto: "Auto Detect",
  };

  const descriptions = {
    dance: "Identify the Indian classical dance form",
    mudra: "Recognize hand mudras (Asamyukta / Samyukta Hastas)",
    posture: "Identify dance postures like Abhanga, Tribhanga",
    auto: "Automatically detect whether it's dance, mudra, or posture",
  };

  // Using port 8001 for backend
  const API_BASE = "http://127.0.0.1:8001";
  const endpoints = {
    dance: `${API_BASE}/dance/`,
    mudra: `${API_BASE}/predict/mudra`,
    posture: `${API_BASE}/posture/`,
    auto: `${API_BASE}/predict/auto`,
  };

  const handleSubmit = async () => {
    if (!file) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    if (user) {
      formData.append("user_email", user);
    }

    try {
      setLoading(true);
      setResult(null);

      const res = await axios.post(endpoints[mode], formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
      const prevHistory = JSON.parse(localStorage.getItem("history") || "[]");
      prevHistory.push(res.data);
      localStorage.setItem("history", JSON.stringify(prevHistory));
    } catch (error: any) {
      console.error(error);
      const errorMessage = error.response?.data?.detail || "Classification failed";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Get the display label based on mode
  const getDisplayLabel = () => {
    if (!result) return null;
    return result.label;
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{
        backgroundImage: "url('/images/dance1.jpeg')",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      <div className="card w-full max-w-lg text-center p-8 bg-white rounded-xl shadow-lg">
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {(["dance", "mudra", "posture", "auto"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setResult(null);
                setFile(null);
              }}
              className={`px-4 py-2 rounded-full font-medium transition ${
                mode === m
                  ? m === "auto" 
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                    : "bg-orange-500 text-white"
                  : "bg-white border border-orange-300 text-orange-600"
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-2">{titles[mode]}</h2>
        <p className="text-gray-500 mb-6">{descriptions[mode]}</p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mb-4 w-full"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full font-semibold py-2 rounded-lg ${
            mode === "auto"
              ? "bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white"
              : "bg-yellow-500 hover:bg-yellow-600 text-white"
          }`}
        >
          {loading ? "Classifying..." : mode === "auto" ? "Auto Detect" : "Classify"}
        </button>

        {result && (
          <div className="mt-6 text-left bg-gray-50 p-4 rounded-lg">
            {/* Show warning if prediction seems wrong */}
            {!result.is_valid && result.warning && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <p className="font-semibold">⚠️ {result.warning}</p>
              </div>
            )}

            {/* Show detected type for auto mode */}
            {mode === "auto" && result.detected_type && (
              <div className="mb-4 p-3 bg-gradient-to-r from-purple-100 to-indigo-100 border border-purple-300 rounded-lg">
                <p className="font-semibold text-purple-700">
                  🎯 Detected: {result.detected_type.charAt(0).toUpperCase() + result.detected_type.slice(1)}
                </p>
                {result.all_predictions && (
                  <div className="mt-2 text-sm text-purple-600">
                    <p>All predictions:</p>
                    {Object.entries(result.all_predictions).map(([type, pred]: [string, any]) => (
                      <p key={type} className="ml-2">
                        • {type}: {pred.label} ({pred.confidence}%)
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}

            <h2 className="text-2xl font-bold">
              {getDisplayLabel()}
            </h2>

            <p className="mt-2">
              Confidence: {result.confidence}%
            </p>

            <p className="mt-4 text-amber-700">
              {result.meaning}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dance;

