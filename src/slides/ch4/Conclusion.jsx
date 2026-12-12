// Presenter: Yamna Abudeeb
import React from "react";
import { Icon, Logo, SlideTitle } from "../../components/ui.jsx";

const POINTS = [
  ["plane", "AeroWise aims to predict flight delays and estimate delay duration."],
  ["swap", "It provides alternative travel recommendations."],
  ["chart", "It uses Machine Learning and SHAP for explainable predictions."],
  ["users", "It helps passengers make informed travel decisions."],
];

export default function Conclusion() {
  return (
    <>
      <SlideTitle kicker="Conclusion">Conclusion</SlideTitle>
      <div className="concl">
        <div className="concl-art">
          <div className="concl-sky"><i /><i /><i /></div>
          <Logo size={88} />
          <b>AeroWise</b>
        </div>
        <div className="concl-list">
          {POINTS.map(([icon, t], i) => (
            <div key={t} className="concl-item" style={{ animationDelay: 0.1 + i * 0.12 + "s" }}>
              <span><Icon name={icon} size={24} /></span>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
