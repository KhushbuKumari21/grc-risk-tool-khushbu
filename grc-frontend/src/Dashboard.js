import { useEffect, useState } from "react";

const mitigationMap = {
  Low: "Accept / Monitor",
  Medium: "Plan mitigation",
  High: "Prioritize action (NIST)",
  Critical: "Immediate response"
};

// Color helper
const levelColor = (score) =>
  score <= 5 ? "#00ff00" :
  score <= 12 ? "#ffff00" :
  score <= 18 ? "#ffa500" : "#ff0000";

// Tooltip helper
const assetsForCell = (risks, l, i) =>
  risks
    .filter(r => r.likelihood === l && r.impact === i)
    .map(r => r.asset)
    .join(", ");

function Dashboard() {
  const [risks, setRisks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [sortAsc, setSortAsc] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/risks")
      .then(res => res.json())
      .then(data => {
        setRisks(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading risks...</p>;

  let filtered =
    filter === "All" ? risks : risks.filter(r => r.level === filter);

  filtered = [...filtered].sort((a, b) =>
    sortAsc ? a.score - b.score : b.score - a.score
  );

  const total = risks.length;
  const highCritical = risks.filter(
    r => r.level === "High" || r.level === "Critical"
  ).length;
  const avgScore = total
    ? (risks.reduce((sum, r) => sum + r.score, 0) / total).toFixed(1)
    : 0;

  // CSV Export
  const exportCSV = () => {
    const headers = ["ID","Asset","Threat","Likelihood","Impact","Score","Level"];
    const rows = filtered.map(r => [
      r.id, r.asset, r.threat, r.likelihood, r.impact, r.score, r.level
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "risks.csv";
    link.click();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* STATS */}
      <div style={{ display: "flex", gap: 20 }}>
        <div><b>Total Risks:</b> {total}</div>
        <div><b>High/Critical:</b> {highCritical}</div>
        <div><b>Average Score:</b> {avgScore}</div>
      </div>

      <br />

      <select value={filter} onChange={e => setFilter(e.target.value)}>
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>

      <button
        onClick={() => setSortAsc(!sortAsc)}
        style={{ marginLeft: 10 }}
      >
        Sort by Score {sortAsc ? "↑" : "↓"}
      </button>

      <button onClick={exportCSV} style={{ marginLeft: 10 }}>
        Export CSV
      </button>

      {/* TABLE */}
      <table border="1" cellPadding="6" width="100%" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Asset</th>
            <th>Threat</th>
            <th>Likelihood</th>
            <th>Impact</th>

            {/* Sortable Score Column */}
            <th
              style={{ cursor: "pointer" }}
              onClick={() => setSortAsc(!sortAsc)}
              title="Click to sort by score"
            >
              Score {sortAsc ? "↑" : "↓"}
            </th>

            <th>Level</th>
            <th>Mitigation</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.asset}</td>
              <td>{r.threat}</td>
              <td>{r.likelihood}</td>
              <td>{r.impact}</td>
              <td>{r.score}</td>
              <td>{r.level}</td>
              <td>{mitigationMap[r.level]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* HEATMAP */}
      <h3>Risk Heatmap (Likelihood × Impact)</h3>

      <div style={{ display: "flex", gap: 16 }}>
        {/* Likelihood axis */}
        <div style={{ display: "flex", flexDirection: "column-reverse", gap: 4 }}>
          {[1,2,3,4,5].map(l => (
            <div key={l} style={{ height: 44, textAlign: "right" }}>{l}</div>
          ))}
          <b>Likelihood</b>
        </div>

        {/* Grid */}
        <div>
          {/* Impact axis */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 44px)", gap: 4 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ textAlign: "center" }}>{i}</div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 44px)", gap: 4 }}>
            {[1,2,3,4,5].map(l =>
              [1,2,3,4,5].map(i => {
                const count = risks.filter(
                  r => r.likelihood === l && r.impact === i
                ).length;
                const score = l * i;

                return (
                  <div
                    key={`${l}-${i}`}
                    title={`${count} risk(s): ${assetsForCell(risks, l, i) || "—"}`}
                    style={{
                      background: levelColor(score),
                      width: 44,
                      height: 44,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 600
                    }}
                  >
                    {count}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ textAlign: "center", marginTop: 6 }}>
            <b>Impact</b>
          </div>
        </div>

        {/* Legend */}
        <div>
          <b>Legend</b>
          <div>🟩 Low (1–5)</div>
          <div>🟨 Medium (6–12)</div>
          <div>🟧 High (13–18)</div>
          <div>🟥 Critical (19–25)</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
