import React from "react";
import { SlideTitle } from "../../components/ui.jsx";
import { PRESENTERS as P } from "../../data/team.js";

const PARTS = [
  { n: 1, t: "Introduction", d: "Background · Problem statement · Aim & objectives · Motivation, scope & contribution", who: [P.fatima, P.raghad, P.hawraa], jump: "background" },
  { n: 2, t: "Literature Review", d: "Search & selection · Classification of studies · Research gap · Justification", who: [P.jood, P.remas], jump: "selection" },
  { n: 3, t: "Methodology & Requirements", d: "Approach & workflow · Dataset · Tools & algorithms · System requirements", who: [P.zahraK, P.shahad, P.fajer, P.rahma], jump: "approach" },
  { n: 4, t: "System Design", d: "Architecture · Sequence diagrams · Prototype · Evaluation plan · Timeline", who: [P.zahraA, P.fatimah, P.shahed, P.yamna], jump: "architecture" },
];

export default function Outline({ goTo }) {
  return (
    <>
      <SlideTitle kicker="Outline">Today's presentation</SlideTitle>
      <div className="outline">
        {PARTS.map((p, i) => (
          <button key={p.n} className="ocard" style={{ animationDelay: i * 0.07 + "s" }} onClick={() => goTo(p.jump)}>
            <span className="num-badge">{p.n}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <div className="who">{p.who.map((w) => <span key={w}>{w}</span>)}</div>
          </button>
        ))}
      </div>
      <p className="foot">Followed by the conclusion and references · click a chapter to jump to it</p>
    </>
  );
}
