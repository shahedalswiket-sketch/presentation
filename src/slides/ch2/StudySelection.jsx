// Presenter: Jood Alali
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const SOURCES = [["G", "Google Scholar"], ["S", "ScienceDirect"], ["I", "IEEE Xplore"], ["D", "DSE Record"]];
const TERMS = ["flight delay prediction", "flight delay detection", "flight recommendation", "machine learning"];
const TOTAL = 61;
const THEMES = [
  { t: "Flight delay detection", n: 3, icon: "search", d: "Finds delays after they happen." },
  { t: "Flight delay prediction", n: 47, icon: "trend", d: "Predicts delays before departure.", main: true },
  { t: "Passenger recommendation and support", n: 11, icon: "bag", d: "Helps passengers when their trip is disrupted." },
];

export default function StudySelection() {
  return (
    <>
      <SlideTitle kicker="2.2 Literature review · Search, selection and classification">How we selected and classified the studies</SlideTitle>
      <div className="sel">
        <div className="sel-left">
          <h4>Where we searched</h4>
          {SOURCES.map(([l, n], i) => (
            <div key={n} className="sel-src" style={{ animationDelay: i * 0.08 + "s" }}><span>{l}</span>{n}</div>
          ))}
          <h4 className="mt">Search terms</h4>
          <div className="sel-terms">{TERMS.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
        <div className="sel-main">
          <div className="sel-flow">
            <div className="sf in"><b><Count to={75} /></b><span>collected</span></div>
            <i>→</i>
            <div className="sf out"><b>−14</b><span>outside scope</span></div>
            <i>→</i>
            <div className="sf fin"><b><Count to={TOTAL} /></b><span>included · 2016–2026</span></div>
          </div>
          <div className="sel-cls">
            {THEMES.map((x, i) => (
              <div key={x.t} className={"sc" + (x.main ? " main" : "")} style={{ animationDelay: 0.2 + i * 0.1 + "s" }}>
                <div className="sc-top">
                  <span className="sc-ic"><Icon name={x.icon} size={20} /></span>
                  <b><Count to={x.n} /></b>
                </div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <div className="sc-bar"><i style={{ width: (x.n / TOTAL) * 100 + "%" }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
