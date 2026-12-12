// Presenter: Rahma Aleid
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const ROWS = [
  ["User Input", "Enter passenger flight and travel details", "Functional"],
  ["Data Retrieval", "Retrieve flight-status and weather data", "Functional"],
  ["Delay Prediction", "Predict Delayed (>15 min) or On-time and show probability", "Functional"],
  ["Delay Duration", "Estimate expected delay duration when delay is predicted", "Functional"],
  ["Explainability", "Display the top 3 SHAP contributing features", "Functional"],
  ["Recommendations", "Provide and filter alternative flights, nearby hotels, and ground transportation", "Functional"],
  ["Bilingual Support", "Support Arabic (RTL) and English (LTR) interfaces", "Non-Functional"],
  ["Response Time", "Display complete prediction result within 3 seconds", "Non-Functional"],
  ["Security & Privacy", "Use HTTPS and do not store personal passenger data beyond the active session", "Non-Functional"],
];

export default function NonFunctionalRequirements() {
  const [f, setF] = useState("All");
  return (
    <>
      <div className="title-row">
        <SlideTitle kicker="Main System Requirements">Key Non-Functional Requirements</SlideTitle>
        <div className="seg">{["All", "Functional", "Non-Functional"].map((k) => <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}>{k}</button>)}</div>
      </div>
      <table className="tbl req-tbl">
        <thead><tr><th>Category</th><th>Requirement</th><th>Type</th></tr></thead>
        <tbody>
          {ROWS.map(([c, r, t], i) => (
            <tr key={c} className={(f === "All" || f === t ? "" : "dim") + (t === "Non-Functional" ? " nf" : "")} style={{ animationDelay: i * 0.04 + "s" }}>
              <td><b>{c}</b></td><td>{r}</td><td><span className={"type " + (t === "Functional" ? "f" : "n")}>{t}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="oqr">
        <h4>Other Quality Requirements</h4>
        <div className="oqr-row">
          <div><Icon name="target" size={22} /><p><b>Recommendation Correctness:</b> 100% of options satisfy constraints in at least 10 scenarios.</p></div>
          <div><Icon name="shield" size={22} /><p><b>Security &amp; Privacy:</b> HTTPS and no passenger data stored beyond the active session.</p></div>
        </div>
      </div>
    </>
  );
}
