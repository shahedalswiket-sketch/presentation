// Presenter: Yamna Abudeeb
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const METHODS = ["Model Performance Testing", "Functional Testing", "Usability Testing", "Response Time Testing"];
const METRICS = [
  { icon: "target", l: "Accuracy", v: <>≥ <Count to={72} suf="%" /></> },
  { icon: "layers", l: "Recall (Delayed Class)", v: <>≥ <Count to={70.8} dec={1} suf="%" /></> },
  { icon: "trend", l: "F1-Score", v: <>≥ <Count to={0.711} dec={3} /></> },
  { icon: "clock", l: "MAE", v: <>≤ <Count to={12.9} dec={1} /> minutes</> },
  { icon: "sparkle", l: "Response Time", v: <>≤ <Count to={3} /> seconds</> },
];
const SYSTEM = [["gear", "Recommendation Accuracy"], ["lang", "Bilingual Interface Testing"], ["chart", "SHAP Explainability"], ["shield", "Error Handling"]];

export default function Evaluation() {
  return (
    <>
      <SlideTitle kicker="4.4 System Design">Evaluation Plan</SlideTitle>
      <div className="eval">
        <div className="eval-card" style={{ animationDelay: "0s" }}>
          <div className="eval-head"><Icon name="clipboard" size={26} /><h3>Evaluation Methods</h3></div>
          {METHODS.map((m) => <div key={m} className="eval-row"><span className="chk"><Icon name="check" size={16} stroke={2.6} /></span>{m}</div>)}
        </div>
        <div className="eval-card navy" style={{ animationDelay: ".1s" }}>
          <div className="eval-head"><Icon name="chart" size={26} /><h3>Evaluation Metrics</h3></div>
          {METRICS.map((m) => <div key={m.l} className="eval-metric"><Icon name={m.icon} size={20} /><span>{m.l}</span><b>{m.v}</b></div>)}
        </div>
        <div className="eval-card" style={{ animationDelay: ".2s" }}>
          <div className="eval-head"><Icon name="phone" size={26} /><h3>System Evaluation</h3></div>
          {SYSTEM.map(([i, t]) => <div key={t} className="eval-row"><span className="ic"><Icon name={i} size={18} /></span>{t}</div>)}
        </div>
      </div>
    </>
  );
}
