// Presenter: Jood Alali
import React from "react";
import { SlideTitle } from "../../components/ui.jsx";

// [name, number of the 9 closest studies, compared in AeroWise?]
const ALGOS = [["LightGBM", 3], ["XGBoost", 3, true], ["CatBoost", 2, true], ["RF", 2, true], ["SVM", 2], ["KNN", 2], ["MLP", 2], ["CNN", 1]];
// [model, best accuracy %, reference, Saudi data?]
const ACC = [["LightGBM", 94.45, "[53]", true], ["RF", 88, "[64]"], ["XGBoost", 85.3, "[51]"], ["CatBoost", 76, "[2]", true], ["CNN*", 72.31, "[59]"]];
const LIMITS = [
  { n: 6, t: "Limited or no passenger options", r: "[2], [53], [51], [59], [62], [64]" },
  { n: 2, t: "One airport only", r: "[53], [54]" },
  { n: 2, t: "Not linked to a predicted delay", r: "[54], [61]" },
];

export default function KeyTakeaways() {
  return (
    <>
      <SlideTitle kicker="2.2 Literature review · Key takeaways">What the closest studies show</SlideTitle>
      <div className="tk">
        <div className="tk-card" style={{ animationDelay: "0s" }}>
          <h3>Most used algorithms</h3>
          <p className="tk-sub">How many of the 9 studies use each one</p>
          <div className="tk-hbars">
            {ALGOS.map(([n, v, ours], i) => (
              <div key={n} className="tk-hrow">
                <span>{n}</span>
                <div><i className={ours ? "ours" : ""} style={{ width: (v / 3) * 100 + "%", animationDelay: 0.1 + i * 0.04 + "s" }} /></div>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <p className="tk-note">Purple: compared in AeroWise. 3 studies use non-ML methods.</p>
        </div>

        <div className="tk-card" style={{ animationDelay: ".1s" }}>
          <h3>Highest accuracy reported</h3>
          <p className="tk-sub">Best model in each study that reports accuracy</p>
          <div className="tk-vbars">
            {ACC.map(([m, v, ref, sa], i) => (
              <div key={m} className="tk-vcol">
                <b>{v}%</b>
                <i className={sa ? "sa" : ""} style={{ height: v + "%", animationDelay: 0.15 + i * 0.05 + "s" }} />
                <span>{m}<small>{ref}</small></span>
              </div>
            ))}
          </div>
          <p className="tk-note">Dark blue: Saudi data · *Recommendation accuracy · Others report different metrics.</p>
        </div>

        <div className="tk-card navy" style={{ animationDelay: ".2s" }}>
          <h3>Most common limitations</h3>
          <p className="tk-sub">How many of the 9 studies share each one</p>
          {LIMITS.map((x) => (
            <div key={x.t} className="tk-lim">
              <div className="tk-dots">{Array.from({ length: 9 }, (_, i) => <i key={i} className={i < x.n ? "on" : ""} />)}</div>
              <div><p><b>{x.n} of 9</b> · {x.t}</p><small>{x.r}</small></div>
            </div>
          ))}
        </div>
      </div>
      <div className="tk-why">
        <b>Why RF, XGBoost and CatBoost?</b>
        <p>They work well with structured flight data, handle both classification and regression, and have been tested before in flight delay prediction studies.</p>
      </div>
    </>
  );
}
