// Presenter: Rahma Aleid
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const STEPS = [
  { icon: "user", t: "Passenger Input", d: ["Enter flight and travel information"] },
  { icon: "cloud", t: "Data Retrieval", d: ["Retrieve flight-status and weather data"] },
  { icon: "trend", t: "Delay Prediction", d: ["Predict Delayed (>15 min) or On-time", "Display prediction probability"] },
  { icon: "clock", t: "Delay Duration", d: ["Estimate expected delay duration"], tag: "Only if Delayed", delayedOnly: true },
  { icon: "chart", t: "SHAP Explanation", d: ["Show top 3 contributing features"] },
  { icon: "map", t: "Travel Recommendations", d: ["Provide and filter:", "• Alternative flights", "• Nearby hotels", "• Ground transportation"], delayedOnly: true },
];

export default function FunctionalRequirements() {
  const [scenario, setScenario] = useState("delayed");
  return (
    <>
      <div className="title-row">
        <SlideTitle kicker="Main System Requirements" lead="Passenger-oriented mobile application for flight-delay prediction and travel support">Main Functional Requirements of AeroWise</SlideTitle>
        <div className="seg">
          <button className={scenario === "delayed" ? "on" : ""} onClick={() => setScenario("delayed")}>Delayed flight</button>
          <button className={scenario === "ontime" ? "on" : ""} onClick={() => setScenario("ontime")}>On-time flight</button>
        </div>
      </div>
      <div className="fr">
        {STEPS.map((s, i) => {
          const off = scenario === "ontime" && s.delayedOnly;
          return (
            <React.Fragment key={s.t}>
              <div className={"fr-step" + (off ? " off" : "")} style={{ animationDelay: i * 0.1 + "s" }}>
                <div className="fr-head"><span>{i + 1}</span>{s.t}</div>
                <div className="fr-ic"><Icon name={s.icon} size={34} /></div>
                <div className="fr-body">{s.d.map((l) => <p key={l}>{l}</p>)}</div>
                {s.tag && <em>{s.tag}</em>}
              </div>
              {i < STEPS.length - 1 && <i className="fr-arrow">→</i>}
            </React.Fragment>
          );
        })}
      </div>
      <div className={"fr-cond" + (scenario === "ontime" ? " off" : "")}><span>If Delayed (&gt;15 min)</span></div>
      <p className="fr-caption">The system receives flight data, predicts delays, explains results, and provides travel recommendations</p>
    </>
  );
}
