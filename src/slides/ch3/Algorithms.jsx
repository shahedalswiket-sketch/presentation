// Presenter: Fajer Aljumah
import React, { useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";

const ALGOS = [
  { n: "Random Forest", d: "Combines the predictions of multiple decision trees to improve prediction stability and reduce errors.", kind: "rf" },
  { n: "XGBoost", d: "Builds decision trees sequentially, where each new tree works on correcting the errors made by previous trees.", kind: "xgb" },
  { n: "CatBoost", d: "Uses gradient boosting to build accurate predictions and can handle categorical features, such as airlines and airports.", kind: "cat" },
];

function Tree({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L-16 22 M0 0 L16 22 M-16 22 L-24 44 M-16 22 L-8 44 M16 22 L8 44 M16 22 L24 44" stroke="currentColor" strokeWidth="2" fill="none" />
      {[[0, 0], [-16, 22], [16, 22], [-24, 44], [-8, 44], [8, 44], [24, 44]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4.5" fill="currentColor" />)}
    </g>
  );
}

function Visual({ kind }) {
  if (kind === "rf") return (
    <svg viewBox="0 0 260 110" className="algo-vis">
      <Tree x={40} y={8} /><Tree x={130} y={8} /><Tree x={220} y={8} />
      <path d="M40 60 L130 86 M130 60 L130 86 M220 60 L130 86" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
      <rect x="92" y="86" width="76" height="22" rx="11" className="algo-out" /><text x="130" y="101" textAnchor="middle" className="algo-t">combine</text>
    </svg>
  );
  if (kind === "xgb") return (
    <svg viewBox="0 0 260 110" className="algo-vis">
      <Tree x={36} y={20} s={0.9} /><Tree x={130} y={20} s={0.9} /><Tree x={224} y={20} s={0.9} />
      <path d="M66 42 H98 M160 42 H192" stroke="currentColor" strokeWidth="2" markerEnd="url(#ah2)" fill="none" />
      <defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker></defs>
      <text x="82" y="34" textAnchor="middle" className="algo-t sm">fix errors</text><text x="176" y="34" textAnchor="middle" className="algo-t sm">fix errors</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 260 110" className="algo-vis">
      <rect x="6" y="14" width="78" height="22" rx="11" className="algo-tag" /><text x="45" y="29" textAnchor="middle" className="algo-t">airline</text>
      <rect x="6" y="48" width="78" height="22" rx="11" className="algo-tag" /><text x="45" y="63" textAnchor="middle" className="algo-t">airport</text>
      <path d="M86 25 L120 40 M86 59 L120 44" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
      <Tree x={150} y={10} /><Tree x={226} y={10} />
      <path d="M176 32 H198" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}

// Grouped by task: Prediction (regression) and Detection (classification).
const GROUPS = [
  { t: "Prediction", s: "Regression", algos: ["rf", "cat"] },
  { t: "Detection", s: "Classification", algos: ["xgb"] },
];

export default function Algorithms() {
  const [on, setOn] = useState(null);
  return (
    <>
      <SlideTitle kicker="Methodology">Machine Learning Algorithms</SlideTitle>
      <div className="algo-groups">
        {GROUPS.map((g, gi) => (
          <section key={g.t} className={"algo-group g" + gi}>
            <header><h3>{g.t}</h3><span>{g.s}</span></header>
            <div className="algos" style={{ gridTemplateColumns: `repeat(${g.algos.length}, 1fr)` }}>
              {g.algos.map((k) => {
                const i = ALGOS.findIndex((a) => a.kind === k);
                const a = ALGOS[i];
                return (
                  <button key={a.n} className={"algo" + (on === i ? " on" : on === null ? "" : " dim")} onClick={() => setOn(on === i ? null : i)} style={{ animationDelay: i * 0.1 + "s" }}>
                    <Visual kind={a.kind} />
                    <h3>{a.n}</h3>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
