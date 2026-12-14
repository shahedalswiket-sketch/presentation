// Presenter: Fatima Alhashim
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const PROBLEMS = [
  {
    icon: "clock", t: "Flight Delays",
    d: "Flights can be delayed, and passengers often do not know about the delay in advance, which can lead to waiting at the airport.",
    stat: { v: 72, d: "of passengers who experienced flight delays found out about the delay at the airport." },
  },
  {
    icon: "map", t: "Lack of Recommendations",
    d: "When a flight is delayed, passengers often have no clear options and have to search for travel alternatives on their own.",
  },
  {
    icon: "layers", t: "Lack of an Integrated Application",
    d: "Flights, hotels, and transportation services are available across different apps. None of the reviewed apps combines flight delay prediction and travel alternatives in one place.",
  },
];

// Other results from the same survey (the 21% result was removed).
const MORE = [
  [49, "received limited or late information."],
  [48, "did not know the delay duration."],
];

export default function ProblemStatement() {
  return (
    <>
      <SlideTitle kicker="Introduction">Problem Statement</SlideTitle>
      <div className="prob">
        {PROBLEMS.map((p, i) => (
          <div key={p.t} className={"prob-card" + (p.stat ? " top" : "")} style={{ animationDelay: i * 0.1 + "s" }}>
            <div className="prob-head">
              <span className="num-badge">{i + 1}</span>
              <Icon name={p.icon} size={26} />
            </div>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            {p.stat && (
              <div className="prob-stat">
                <b><Count to={p.stat.v} suf="%" /></b>
                <span>{p.stat.d}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="prob-survey">
        <span className="lbl">Our survey · 118 passengers who experienced flight delays</span>
        {MORE.map(([v, t]) => (
          <div key={t}><b><Count to={v} suf="%" /></b><p>{t}</p></div>
        ))}
      </div>
    </>
  );
}
