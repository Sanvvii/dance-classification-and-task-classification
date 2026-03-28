import { useState } from "react";
import { predictPosture } from "../../api/predict";
import { useAuth } from "../context/AuthContext";

const Posture = () => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleClassify = async () => {
    if (!file) {
      alert("Please upload an image");
      return;
    }

    setLoading(true);
    try {
      const res = await predictPosture(file, user ?? undefined);
      setResult(res.data);
      const prevHistory = JSON.parse(localStorage.getItem("history") || "[]");
      prevHistory.push(res.data);
      localStorage.setItem("history", JSON.stringify(prevHistory));
    } catch (error) {
      console.error(error);
      alert("Posture classification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="card w-[440px] text-center" style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,248,240,0.9) 100%)',
        padding: '2rem',
        borderRadius: '1rem',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
      }}>

        <h2 className="page-title" style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ea580c', marginBottom: '0.5rem', fontFamily: 'serif' }}>
          Posture Classification
        </h2>
        <p className="muted-text" style={{ color: '#92400e', marginBottom: '1.5rem' }}>
          Recognize classical dance postures using AI
        </p>

        <input
          type="file"
          accept="image/*"
          className="mb-6 mx-auto"
          style={{
            display: 'block',
            margin: '0 auto 1.5rem',
            padding: '0.5rem',
            border: '2px dashed #d97706',
            borderRadius: '0.5rem',
            width: '100%'
          }}
          onChange={(e) => {
            setFile(e.target.files ? e.target.files[0] : null);
            setResult(null);
          }}
        />

        <button
          className="btn-primary mb-6"
          style={{
            background: 'linear-gradient(135deg, #ea580c 0%, #d97706 100%)',
            color: 'white',
            padding: '0.75rem 2rem',
            borderRadius: '0.5rem',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
            width: '100%'
          }}
          onClick={handleClassify}
          disabled={loading}
        >
          {loading ? "Classifying..." : "Classify Posture"}
        </button>

        {result && (
          <div className="mt-4" style={{ 
            background: 'rgba(255,255,255,0.8)', 
            borderRadius: '0.75rem', 
            padding: '1.5rem',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {/* Show warning if prediction seems wrong */}
            {!result.is_valid && result.warning && (
              <div style={{ 
                background: '#fef2f2', 
                border: '1px solid #fecaca', 
                color: '#b91c1c', 
                padding: '0.75rem', 
                borderRadius: '0.5rem', 
                marginBottom: '1rem',
                fontSize: '0.875rem'
              }}>
                ⚠️ {result.warning}
              </div>
            )}
            
            <p className="text-xl font-semibold" style={{ color: '#ea580c', fontSize: '1.5rem', fontWeight: 'bold' }}>
              {result.label}
            </p>
            {result.confidence !== null && (
              <p style={{ color: '#78350f', marginTop: '0.25rem' }}>
                Confidence: {result.confidence}%
              </p>
            )}
            {result.meaning && (
              <p style={{ color: '#b45309', marginTop: '0.75rem', fontStyle: 'italic' }}>
                {result.meaning}
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Posture;

