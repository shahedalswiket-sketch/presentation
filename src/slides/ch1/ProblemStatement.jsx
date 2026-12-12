// Presenter: Fatima Alhashim
import React from "react";
import { Count, SlideTitle } from "../../components/ui.jsx";

const RESULTS = [
  [72, "learned about the delay at the airport."],
  [49, "received limited or late information."],
  [48, "did not know the delay duration."],
  [21, "had difficulty finding alternative flights."],
];

export default function ProblemStatement() {
  return (
    <>
      <SlideTitle kicker="Problem Statement">
        Passengers often receive delay information too late and face difficulties finding travel alternatives.
      </SlideTitle>
      <div className="survey">
        <div className="survey-head">
          <h3>Our Survey Results</h3>
          <span>Based on 118 passengers who experienced flight delays.</span>
        </div>
        <div className="survey-grid">
          {RESULTS.map(([v, t], i) => (
            <div key={t} className={"survey-item" + (i === 0 ? " top" : "")} style={{ animationDelay: i * 0.1 + "s" }}>
              <b><Count to={v} suf="%" /></b>
              <p>{t}</p>
              <div className="track"><i style={{ width: v + "%", animationDelay: 0.2 + i * 0.1 + "s" }} /></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
