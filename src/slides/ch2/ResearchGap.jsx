// Presenter: Remas Alqahtani
// Content from Section 2.3 of the report. Only the limitations are shown (the solutions were removed).
import React from "react";
import { SlideTitle } from "../../components/ui.jsx";

const GAPS = [
  { g: "Predictions are not linked to passenger actions", e: "[2], [48], [33] predict or explain delays; FlightSense [51] adds chat but no alternative flights or hotels." },
  { g: "Recommendation is not delay-aware", e: "[36], [37], [39] rank by preference and search; [61] is not triggered by delays." },
  { g: "Recovery research is airline-side or simulated", e: "[62], [63], [72] focus on the airline, simulated networks or concepts; [64] offers only basic alternatives." },
  { g: "Limited coverage of the Saudi context", e: "Only [2] and [53] use Saudi data, and neither offers passenger options." },
];

export default function ResearchGap() {
  return (
    <>
      <SlideTitle kicker="2.3 Research gap" lead="Prediction and passenger recommendation have grown as separate lines of research.">Where the literature stops</SlideTitle>
      <div className="gaps">
        {GAPS.map((g, i) => (
          <div key={g.g} className="gap" style={{ animationDelay: i * 0.08 + "s" }}>
            <span className="num-badge">{i + 1}</span>
            <h3>{g.g}</h3>
            <p className="gap-ev">{g.e}</p>
          </div>
        ))}
      </div>
    </>
  );
}
