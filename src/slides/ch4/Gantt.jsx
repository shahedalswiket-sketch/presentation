// Presenter: Yamna Abudeeb
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
// start / end measured in months from the start of August 2026
const PHASES = [
  { icon: "clipboard", t: "Proposal & System Design", s: 0, e: 5, when: "Aug – Dec 2026" },
  { icon: "database", t: "Data Collection & Preparation", s: 5, e: 6.5, when: "Jan – Feb 2027" },
  { icon: "code", t: "Model Development", s: 6, e: 7.5, when: "Feb – Mar 2027" },
  { icon: "layers", t: "Recommendation Engine & Integration", s: 7, e: 8.5, when: "Mar – Apr 2027" },
  { icon: "done", t: "Testing & Final Report", s: 8.5, e: 10, when: "Apr – May 2027" },
];
const TODAY = 4.4; // 13 December 2026

export default function Gantt() {
  const [hover, setHover] = useState(null);
  const pct = (m) => (m / MONTHS.length) * 100 + "%";
  return (
    <>
      <SlideTitle kicker="Project plan">Project Timeline (Gantt Chart)</SlideTitle>
      <div className="gantt">
        <div className="g-row g-head">
          <span>Phase</span>
          <div className="g-months">{MONTHS.map((m, i) => <span key={m} className={i === 5 ? "yr" : ""}>{m}</span>)}</div>
        </div>
        {PHASES.map((p, i) => (
          <div key={p.t} className={"g-row" + (hover === i ? " hover" : "")} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <span className="g-label"><Icon name={p.icon} size={20} />{p.t}</span>
            <div className="g-track">
              <i className={"g-bar b" + i} style={{ left: pct(p.s), width: pct(p.e - p.s), animationDelay: i * 0.12 + "s" }}><em>{p.when}</em></i>
            </div>
          </div>
        ))}
        <div className="g-today" style={{ left: `calc(356px + (100% - 382px) * ${TODAY / MONTHS.length})` }}><span>Today</span></div>
        <div className="g-sem">
          <span style={{ width: pct(5) }}>CSC 401 · Fall 2026</span>
          <span style={{ width: pct(5) }}>CSC 405 · Spring 2027</span>
        </div>
      </div>
    </>
  );
}
