import React from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const PARTS = [
  { n: 1, t: "Introduction", icon: "plane", d: ["Background", "Problem statement", "Aim & objectives", "Motivation & main contribution"], jump: "background" },
  { n: 2, t: "Literature Review", icon: "book", d: ["Selection & classification", "Key takeaways", "Research gap", "Existing applications", "Justification"], jump: "selection" },
  { n: 3, t: "Methodology & Requirements", icon: "flask", d: ["Approach & workflow", "Dataset", "Tools & algorithms", "System requirements"], jump: "approach" },
  { n: 4, t: "System Design", icon: "layers", d: ["Architecture", "Sequence diagrams", "Prototype", "Evaluation plan", "Timeline"], jump: "architecture" },
];

export default function Outline({ goTo }) {
  return (
    <>
      <SlideTitle kicker="Outline">Today's presentation</SlideTitle>
      <div className="outline">
        {PARTS.map((p, i) => (
          <button key={p.n} className={"ocard o" + i} style={{ animationDelay: i * 0.07 + "s" }} onClick={() => goTo(p.jump)}>
            <div className="ocard-top">
              <span className="num-badge">{p.n}</span>
              <Icon name={p.icon} size={26} />
            </div>
            <h3>{p.t}</h3>
            <ul>{p.d.map((x) => <li key={x}>{x}</li>)}</ul>
            <span className="ocard-go">Go to chapter <Icon name="next" size={16} stroke={2.4} /></span>
          </button>
        ))}
      </div>
      <p className="outline-foot">Followed by the conclusion and references</p>
    </>
  );
}
