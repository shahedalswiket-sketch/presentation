// Presenter: Remas Alqahtani
// Content from Section 2.3 of the report (no separate content was sent for this slide).
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const GAPS = [
  { g: "Predictions are not linked to passenger actions", e: "[2], [48], [33] predict or explain delays; FlightSense [51] adds chat but no alternative flights or hotels.", a: "Shows delay probability and expected duration together with practical options." },
  { g: "Recommendation is not delay-aware", e: "[36], [37], [39] rank by preference and search; [61] is not triggered by delays.", a: "Triggers recommendations when a delay is predicted, using budget and ticket class." },
  { g: "Recovery research is airline-side or simulated", e: "[62], [63], [72] focus on the airline, simulated networks or concepts; [64] offers only basic alternatives.", a: "Focuses on the passenger's decision, not airline-wide rescheduling." },
  { g: "Limited coverage of the Saudi context", e: "Only [2] and [53] use Saudi data, and neither offers passenger options.", a: "Applies prediction to Saudi domestic flights with local alternatives." },
];

export default function ResearchGap() {
  const [open, setOpen] = useState(-1);
  return (
    <>
      <SlideTitle kicker="2.3 Research gap" lead="Prediction and passenger recommendation have grown as separate lines of research.">Where the literature stops</SlideTitle>
      <div className="gaps">
        {GAPS.map((g, i) => (
          <button key={g.g} className={"gap" + (open === i ? " open" : "")} onClick={() => setOpen(open === i ? -1 : i)} style={{ animationDelay: i * 0.08 + "s" }}>
            <span className="num-badge">{i + 1}</span>
            <h3>{g.g}</h3>
            <p className="gap-ev">{g.e}</p>
            <div className="gap-fix"><Icon name="check" size={18} stroke={2.4} /><span>{g.a}</span></div>
          </button>
        ))}
      </div>
    </>
  );
}
