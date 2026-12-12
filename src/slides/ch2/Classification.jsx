// Presenter: Jood Alali
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const THEMES = [
  {
    t: "Flight delay detection", n: 3, icon: "search",
    does: "Finds delays that have already happened, using flight-status or flight-path data.",
    methods: ["Turnaround process analysis", "ADS-B flight-path analysis", "Random Forest and LSTM"],
    lim: "Works after the delay happens, so it cannot warn passengers early.",
  },
  {
    t: "Flight delay prediction", n: 47, icon: "trend", main: true,
    does: "Predicts before departure whether a flight will be delayed, and by how many minutes.",
    methods: ["Random Forest, Bagging, Stacking", "XGBoost, CatBoost, LightGBM", "SVM, Naive Bayes, KNN, LR", "Regression for delay minutes"],
    lim: "Mostly one airport or one airline. Only 2 studies use Saudi data.",
  },
  {
    t: "Passenger recommendation and support", n: 11, icon: "bag",
    does: "Recommends flights or helps passengers when their trip is disrupted.",
    methods: ["Personalised flight ranking", "Travel planning: flights and hotels", "Disruption recovery"],
    lim: "Driven by preferences, price or the airline, not by a predicted delay.",
  },
];

export default function Classification() {
  return (
    <>
      <SlideTitle kicker="2.2 Literature review · Classification of studies">Classification of the reviewed studies</SlideTitle>
      <div className="cls">
        {THEMES.map((x, i) => (
          <div key={x.t} className={"cls-card" + (x.main ? " main" : "")} style={{ animationDelay: i * 0.1 + "s" }}>
            <div className="cls-head">
              <span className="cls-ic"><Icon name={x.icon} size={22} /></span>
              <h3>{x.t}</h3>
              <b><Count to={x.n} /></b>
            </div>
            <span className="lbl">What it does</span>
            <p>{x.does}</p>
            <span className="lbl">Common methods</span>
            <div className="chips">{x.methods.map((m) => <span key={m}>{m}</span>)}</div>
            <div className="cls-lim">
              <span className="lbl">Limitation</span>
              <p><Icon name="alert" size={18} />{x.lim}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
