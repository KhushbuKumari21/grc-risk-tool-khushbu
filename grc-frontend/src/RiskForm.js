import { useState } from "react";

function RiskForm() {
  const [asset, setAsset] = useState("");
  const [threat, setThreat] = useState("");
  const [likelihood, setLikelihood] = useState(3);
  const [impact, setImpact] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const score = likelihood * impact;
  const level =
    score <= 5 ? "Low" :
    score <= 12 ? "Medium" :
    score <= 18 ? "High" : "Critical";

  const submitRisk = async () => {
    setError("");

    if (!asset.trim() || !threat.trim()) {
      setError("Asset and Threat are required");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/assess-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asset,
          threat,
          likelihood,
          impact
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Failed to add risk");
      }

      alert("Risk added successfully");

      // Reset form
      setAsset("");
      setThreat("");
      setLikelihood(3);
      setImpact(3);

      // Refresh dashboard
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 15, marginBottom: 20 }}>
      <h3>Add Risk</h3>

      {error && (
        <div style={{ color: "red", marginBottom: 10 }}>
          {error}
        </div>
      )}

      <input
        placeholder="Asset"
        value={asset}
        onChange={e => setAsset(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Threat"
        value={threat}
        onChange={e => setThreat(e.target.value)}
      />
      <br /><br />

      <div>
        <label>
          Likelihood: <b>{likelihood}</b>
        </label>
        <br />
        <input
          type="range"
          min="1"
          max="5"
          value={likelihood}
          onChange={e => setLikelihood(Number(e.target.value))}
        />
      </div>

      <br />

      <div>
        <label>
          Impact: <b>{impact}</b>
        </label>
        <br />
        <input
          type="range"
          min="1"
          max="5"
          value={impact}
          onChange={e => setImpact(Number(e.target.value))}
        />
      </div>

      <br />

      <b>Preview:</b> Score {score} | Level {level}
      <br /><br />

      <button onClick={submitRisk} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}

export default RiskForm;
