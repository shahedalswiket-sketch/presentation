// Presenter: Fajer Aljumah
import React, { useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";

const TOOLS = [
  ["Flutter", "Develops the mobile application.", "app"],
  ["Dart", "Programming language used with Flutter.", "app"],
  ["Python", "Handles data processing and machine learning.", "data"],
  ["FastAPI", "Connects the app with the backend through APIs.", "app"],
  ["Google Colab", "Develops and trains ML models.", "ml"],
  ["Pandas", "Cleans and processes datasets.", "data"],
  ["NumPy", "Performs numerical calculations.", "data"],
  ["Scikit-learn", "Implements and evaluates Random Forest.", "ml"],
  ["SHAP", "Explains predictions by identifying the main influencing factors.", "ml"],
  ["Recommendation Techniques", "Suggests suitable flights, hotels, and transportation using passenger needs and filtering rules.", "app"],
];
const GROUPS = [["all", "All"], ["app", "Application"], ["data", "Data"], ["ml", "Machine learning"]];

export default function Tools() {
  const [g, setG] = useState("all");
  return (
    <>
      <div className="title-row">
        <SlideTitle kicker="Methodology">Tools &amp; Technologies</SlideTitle>
        <div className="seg">{GROUPS.map(([k, t]) => <button key={k} className={g === k ? "on" : ""} onClick={() => setG(k)}>{t}</button>)}</div>
      </div>
      <div className="tools">
        {TOOLS.map(([n, d, grp], i) => (
          <div key={n} className={"tool g-" + grp + (g === "all" || g === grp ? "" : " dim")} style={{ animationDelay: i * 0.04 + "s" }}>
            <b>{n}</b>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </>
  );
}
