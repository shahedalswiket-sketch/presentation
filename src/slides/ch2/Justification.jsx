// Presenter: Remas Alqahtani
import React, { useEffect, useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const OPTIONS = [
  { icon: "plane", t: "Alternative flights", d: "Suggests alternative flights when a delay is predicted." },
  { icon: "bed", t: "Nearby accommodation", d: "Suggests nearby places to stay." },
  { icon: "car", t: "Ground transportation", d: "Suggests ground-transport options." },
];

export default function Justification() {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setLit((x) => (x + 1) % 3), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <SlideTitle kicker="Chapter 2 | Justification" lead="Existing apps split flights, hotels and rides across different platforms, and none predicts delays. AeroWise is needed to connect delay prediction with passenger-focused recommendations in one application.">Why AeroWise?</SlideTitle>
      <div className="jst">
        <div className="jst-pred">
          <span className="lbl">Flight delay prediction</span>
          <Icon name="trend" size={30} />
          <b>Delay probability</b>
          <b className="plus">+ Expected duration</b>
        </div>
        <div className="jst-links">
          {OPTIONS.map((_, i) => <i key={i} className={lit === i ? "on" : ""} />)}
        </div>
        <div className="jst-opts">
          {OPTIONS.map((o, i) => (
            <button key={o.t} className={"jst-opt" + (lit === i ? " on" : "")} onMouseEnter={() => setLit(i)} onClick={() => setLit(i)}>
              <span><Icon name={o.icon} size={24} /></span>
              <div><b>{o.t}</b><p>{o.d}</p></div>
            </button>
          ))}
          <p className="jst-note"><Icon name="filter" size={16} /> Recommendations consider destination, budget, and ticket class.</p>
        </div>
      </div>
      <div className="jst-bottom">
        <div className="jst-saudi"><b>Saudi Context:</b> Connects delay prediction with locally available passenger alternatives.</div>
        <div className="jst-main">
          <span className="lbl">Main contribution</span>
          <p>Connecting flight-delay prediction with passenger decision support for Saudi domestic flights — not aiming to outperform existing prediction models.</p>
        </div>
      </div>
    </>
  );
}
