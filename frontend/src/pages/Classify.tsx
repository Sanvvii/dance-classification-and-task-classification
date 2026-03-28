import { useState } from "react";
import {
  predictDance,
  predictMudra,
  predictPosture,
} from "../../api/predict";
import { useAuth } from "../context/AuthContext";

const Classify = () => {
  const { user } = useAuth();
  const [danceFile, setDanceFile] = useState<File | null>(null);
  const [mudraFile, setMudraFile] = useState<File | null>(null);
  const [postureFile, setPostureFile] = useState<File | null>(null);

  const [danceResult, setDanceResult] = useState<any>(null);
  const [mudraResult, setMudraResult] = useState<any>(null);
  const [postureResult, setPostureResult] = useState<any>(null);

  const [danceLoading, setDanceLoading] = useState(false);
  const [mudraLoading, setMudraLoading] = useState(false);
  const [postureLoading, setPostureLoading] = useState(false);

  const handleDance = async () => {
    if (!danceFile) {
      alert("Please upload a dance image");
      return;
    }
    setDanceLoading(true);
    try {
      const res = await predictDance(danceFile, user ?? undefined);
      setDanceResult(res.data);
      const prevHistory = JSON.parse(localStorage.getItem("history") || "[]");
      prevHistory.push(res.data);
      localStorage.setItem("history", JSON.stringify(prevHistory));
    } catch (error) {
      console.error(error);
      alert("Dance classification failed");
    } finally {
      setDanceLoading(false);
    }
  };

  const handleMudra = async () => {
    if (!mudraFile) {
      alert("Please upload a mudra image");
      return;
    }
    setMudraLoading(true);
    try {
      const res = await predictMudra(mudraFile, user ?? undefined);
      setMudraResult(res.data);
      const prevHistory = JSON.parse(localStorage.getItem("history") || "[]");
      prevHistory.push(res.data);
      localStorage.setItem("history", JSON.stringify(prevHistory));
    } catch (error) {
      console.error(error);
      alert("Mudra classification failed");
    } finally {
      setMudraLoading(false);
    }
  };

  const handlePosture = async () => {
    if (!postureFile) {
      alert("Please upload a posture image");
      return;
    }
    setPostureLoading(true);
    try {
      const res = await predictPosture(postureFile, user ?? undefined);
      setPostureResult(res.data);
      const prevHistory = JSON.parse(localStorage.getItem("history") || "[]");
      prevHistory.push(res.data);
      localStorage.setItem("history", JSON.stringify(prevHistory));
    } catch (error) {
      console.error(error);
      alert("Posture classification failed");
    } finally {
      setPostureLoading(false);
    }
  };

  const renderResult = (result: any) => (
    <div className="mt-4 bg-white/70 rounded-xl p-4 shadow-inner text-left">
      <h2 className="text-2xl font-bold">
        {result.label}
      </h2>
      <p className="mt-2">
        Confidence: {result.confidence}%
      </p>
      <p className="mt-4 text-amber-700 text-sm">
        {result.meaning}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 px-8 py-20">
      <h1 className="text-4xl font-bold text-center mb-4">
        Classification Dashboard
      </h1>

      <p className="text-center text-gray-600 mb-12">
        Choose the type of classification you want to perform
      </p>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="card text-center">
          <h2 className="text-2xl font-semibold mb-3">Dance Form</h2>
          <p className="text-gray-500 mb-6">
            Identify the Indian classical dance form from an image
          </p>
          <input
            type="file"
            accept="image/*"
            className="mb-4 mx-auto"
            onChange={(e) => e.target.files && setDanceFile(e.target.files[0])}
          />
          <button className="btn-primary w-full" onClick={handleDance} disabled={danceLoading}>
            {danceLoading ? "Classifying..." : "Classify Dance"}
          </button>
          {danceResult && renderResult(danceResult)}
        </div>

        <div className="card text-center">
          <h2 className="text-2xl font-semibold mb-3">Hand Mudra</h2>
          <p className="text-gray-500 mb-6">
            Recognize hand gestures like Asamyukta & Samyukta Hastas
          </p>
          <input
            type="file"
            accept="image/*"
            className="mb-4 mx-auto"
            onChange={(e) => e.target.files && setMudraFile(e.target.files[0])}
          />
          <button className="btn-primary w-full" onClick={handleMudra} disabled={mudraLoading}>
            {mudraLoading ? "Classifying..." : "Classify Mudra"}
          </button>
          {mudraResult && renderResult(mudraResult)}
        </div>

        <div className="card text-center">
          <h2 className="text-2xl font-semibold mb-3">Posture</h2>
          <p className="text-gray-500 mb-6">
            Identify postures like Abhanga, Samabhanga, Tribhanga
          </p>
          <input
            type="file"
            accept="image/*"
            className="mb-4 mx-auto"
            onChange={(e) => e.target.files && setPostureFile(e.target.files[0])}
          />
          <button className="btn-primary w-full" onClick={handlePosture} disabled={postureLoading}>
            {postureLoading ? "Classifying..." : "Classify Posture"}
          </button>
          {postureResult && renderResult(postureResult)}
        </div>
      </div>
    </div>
  );
};

export default Classify;
