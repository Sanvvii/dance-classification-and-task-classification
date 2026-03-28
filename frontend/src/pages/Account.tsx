import { useEffect, useState } from "react";
import { fetchHistory } from "../../api/predict";
import { useAuth } from "../context/AuthContext";

type HistoryItem = {
  id: number;
  user_email: string;
  category: string;
  label: string;
  confidence: number;
};

export default function Account() {
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const email = user && user.includes("@") ? user : "";
  const username = email ? email.split("@")[0] : "Sowmika";
  const displayName = username
    ? username.charAt(0).toUpperCase() + username.slice(1).toLowerCase()
    : "Sowmika";

  useEffect(() => {
    if (!email) {
      setHistory([]);
      return;
    }
    fetchHistory(email)
      .then((res) => setHistory(res.data))
      .catch(() => setHistory([]));
  }, [email]);

  return (
    <div className="relative min-h-screen flex flex-col items-center bg-gradient-to-br from-[#7A2E0E] to-[#A64B13] overflow-hidden text-white px-6 py-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08),transparent_70%)]" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(216,163,77,0.10),transparent_45%)]" />

      <div className="relative z-10 backdrop-blur-md bg-white/5 border border-yellow-500/40 rounded-2xl px-10 py-7 shadow-2xl text-center">
        <h1 className="text-5xl font-serif font-bold">
          Welcome, {displayName}
        </h1>
        <p className="text-yellow-400 mt-2">
          {email || "Sign in to view your history"}
        </p>
      </div>

      <div className="relative z-10 w-full flex flex-1 items-center justify-center min-h-[440px]">
        <img
          src="/mandala.png"
          alt="Mandala"
          className="absolute w-[900px] opacity-10 animate-rotate-slow pointer-events-none select-none"
        />
        <div className="absolute inset-0 m-auto w-[600px] h-[600px] bg-[#D8A34D] opacity-[0.12] blur-3xl rounded-full" />
        <img
          src="/dancers.png"
          alt="Dancers"
          className="relative w-[400px] animate-float pointer-events-none select-none"
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-md rounded-xl p-6 border border-yellow-500/30">
        <h2 className="text-2xl font-serif mb-4">Previous Classifications</h2>
        {history.length === 0 ? (
          <p className="text-yellow-200/80">No saved history yet.</p>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b border-yellow-500/20 py-2 last:border-b-0"
            >
              <span>{item.category} - {item.label}</span>
              <span>{Number(item.confidence).toFixed(2)}%</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
