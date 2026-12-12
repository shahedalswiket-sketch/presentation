// Presenter: Hawraa Al Ibrahim
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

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
    t: "Scope", icon: "target",
    items: [
      "Saudi domestic flights with departure delays exceeding 15 minutes.",
      "Historical flight data (2017–2023) and available weather data.",
      "Bilingual mobile application (Arabic and English).",
      "Limited by live data and API availability; no direct booking.",
    ],
  },
  {
    t: "Main Contribution", icon: "sparkle",
    items: [
      "Integrate delay probability, expected duration, and travel recommendations into one application.",
      "Explain predictions using SHAP.",
      "Provide context-aware travel alternatives based on destination, budget, and ticket class.",
    ],
  },
];

export default function MotivationScope() {
  const [focus, setFocus] = useState(null);
  return (
    <>
      <SlideTitle>Motivation, Scope &amp; Main Contribution</SlideTitle>
      <div className="msc">
        {COLUMNS.map((c, i) => (
          <button
            key={c.t}
            className={"msc-col c" + i + (focus === null ? "" : focus === i ? " focus" : " dim")}
            onClick={() => setFocus(focus === i ? null : i)}
            style={{ animationDelay: i * 0.1 + "s" }}
          >
            <div className="msc-head"><span><Icon name={c.icon} size={22} /></span><h3>{c.t}</h3></div>
            <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </button>
        ))}
      </div>
    </>
  );
}
