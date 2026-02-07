import RiskForm from "./RiskForm";
import Dashboard from "./Dashboard";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "auto" }}>
      <h1>GRC Risk Assessment Dashboard</h1>
      <RiskForm />
      <Dashboard />
    </div>
  );
}

export default App;
