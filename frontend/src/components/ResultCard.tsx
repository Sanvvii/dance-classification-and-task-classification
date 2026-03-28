const ResultCard = ({ label, confidence }: any) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Prediction: {label}</h3>
      <p>Confidence: {(confidence * 100).toFixed(2)}%</p>
    </div>
  );
};

export default ResultCard;
