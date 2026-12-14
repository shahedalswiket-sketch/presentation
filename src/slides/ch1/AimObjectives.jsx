// Presenter: Raghad Al Osfur
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const OBJECTIVES = [
  { id: "O1", icon: "brain", t: "Build Machine Learning Models", d: "Develop a classification model to identify delayed and on-time flights, and a regression model to predict delay duration." },
  { id: "O2", icon: "target", t: "Select the Best Algorithms", d: "Evaluate and compare different algorithms to identify the best-performing models for classification and regression." },
  { id: "O3", icon: "map", t: "Create Algorithm-Based Systems", d: "Create algorithm-based systems that recommend alternative flights, hotels, and transportation options based on the passenger’s destination, budget, and ticket class (if applicable)." },
  { id: "O4", icon: "lang", t: "Integrate a Bilingual Application", d: "Combine the developed models and recommendation system into one application supporting Arabic and English." },
  { id: "O5", icon: "done", t: "Test and Evaluate", d: "Assess the application using predefined test cases to ensure that its main features function as expected." },
];

export default function AimObjectives() {
  const [active, setActive] = useState(0);
  const o = OBJECTIVES[active];
  return (
    <>
      <SlideTitle kicker="Aim & Objectives">Aim</SlideTitle>
      <p className="aim">
        To design a <b>bilingual mobile application</b> that <b>forecasts flight delays</b> and provides passengers with <b>suitable travel alternatives</b>.
      </p>
      <div className="obj-row">
        {OBJECTIVES.map((x, i) => (
          <button key={x.id} className={"obj" + (i === active ? " on" : "")} onClick={() => setActive(i)} style={{ animationDelay: i * 0.06 + "s" }}>
            <span className="obj-id">{x.id}</span>
            <Icon name={x.icon} size={24} />
            <b>{x.t}</b>
          </button>
        ))}
      </div>
      <div className="obj-detail" key={active}>
        <span>{o.id}</span>
        <div><b>{o.t}</b><p>{o.d}</p></div>
      </div>
    </>
  );
}
