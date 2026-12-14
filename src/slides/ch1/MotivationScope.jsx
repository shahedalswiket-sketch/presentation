// Presenter: Hawraa Al Ibrahim
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

// Each item is a sentence, or [sentence, [sub-points]].
const COLUMNS = [
  {
    t: "Motivation", icon: "users",
    items: [
      "Support passengers in making informed decisions during flight delays.",
      "Reduce information search time and travel uncertainty.",
      "Align with Saudi Vision 2030 digital transformation goals [4].",
    ],
  },
  {
    t: "Main Contribution", icon: "sparkle",
    items: [
      "Integrate delay probability, expected duration, and travel recommendations into one application.",
      ["Explain predictions using SHAP:", [
        <><b>Weather:</b> wind and rainfall.</>,
        <><b>Flight-related:</b> airline and departure time.</>,
        <><b>Emergency:</b> Flightradar24 monitoring.</>,
      ]],
      ["Provide travel recommendations using:", [
        <><b>Context-aware:</b> passenger's situation and preferences.</>,
        <><b>Rule-based:</b> filtering unsuitable options.</>,
      ]],
    ],
  },
];

export default function MotivationScope() {
  const [focus, setFocus] = useState(null);
  return (
    <>
      <SlideTitle>Motivation &amp; Main Contribution</SlideTitle>
      <div className="msc two">
        {COLUMNS.map((c, i) => (
          <button
            key={c.t}
            className={"msc-col c" + (i === 0 ? 0 : 2) + (focus === null ? "" : focus === i ? " focus" : " dim")}
            onClick={() => setFocus(focus === i ? null : i)}
            style={{ animationDelay: i * 0.1 + "s" }}
          >
            <div className="msc-head"><span><Icon name={c.icon} size={22} /></span><h3>{c.t}</h3></div>
            <ul>
              {c.items.map((x, j) => Array.isArray(x) ? (
                <li key={j}>{x[0]}<ul className="msc-sub">{x[1].map((s, k) => <li key={k}>{s}</li>)}</ul></li>
              ) : <li key={j}>{x}</li>)}
            </ul>
          </button>
        ))}
      </div>
    </>
  );
}
