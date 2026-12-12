// Presenter: Zahra Khalfan — Proposed Project Workflow (one slide per phase)
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const PHASES = {
  A: {
    id: "phase-a", name: "Offline Model Development",
    steps: [
      ["database", "Flight Data Acquisition", "Historical Saudi domestic flight records."],
      ["merge", "Integration & Preprocessing", "Merge, clean, and standardize data."],
      ["cloud", "Weather Matching & Feature Engineering", "Combine flight and weather features."],
      ["split", "Data Splitting", "Training, validation, and test sets."],
      ["brain", "Model Training", "Delay classification and duration estimation."],
      ["chart", "Evaluation & Selection", "Select models based on validation performance."],
    ],
    output: "Selected Classifier & Regressor",
  },
  B: {
    id: "phase-b", name: "Mobile Application Operation",
    steps: [
      ["user", "Passenger Flight Information", "Enter flight details and travel preferences."],
      ["server", "Backend API Call", "Send flight information to the backend."],
      ["cloud", "Data Fetching", "Retrieve available flight-status and weather data."],
      ["trend", "Flight Delay Prediction", "Predict delay status and estimate duration if delayed."],
      ["map", "Passenger Results & Recommendations", "Display predictions, SHAP explanations, and suitable travel alternatives."],
    ],
    output: "Passenger Decision Support",
  },
  C: {
    id: "phase-c", name: "System Testing",
    steps: [
      ["code", "Unit Testing", "Verify individual functions and components."],
      ["link", "Integration Testing", "Verify interactions between system components."],
      ["chart", "Model Performance Validation", "Evaluate prediction models on the test set."],
      ["users", "Usability Testing", "Assess navigation, clarity, and user understanding."],
    ],
    output: "Verification Against System Requirements",
  },
};

function PhaseTabs({ current, goTo }) {
  return (
    <div className="phase-tabs">
      {Object.entries(PHASES).map(([k, p]) => (
        <button key={k} className={k === current ? "on" : ""} onClick={() => k !== current && goTo(p.id)}>
          <span>Phase {k}</span>{p.name}
        </button>
      ))}
    </div>
  );
}

function Steps({ steps, active, setActive, list }) {
  return (
    <div className={list ? "wf-list" : "wf-grid n" + steps.length}>
      {steps.map(([icon, t, d], i) => (
        <button key={t} className={"wf-step" + (active === i ? " on" : "")} onClick={() => setActive(active === i ? null : i)} style={{ animationDelay: i * 0.08 + "s" }}>
          <span className="wf-num">{i + 1}</span>
          <span className="wf-ic"><Icon name={icon} size={24} /></span>
          <div><b>{t}</b><p>{d}</p></div>
        </button>
      ))}
    </div>
  );
}

function Output({ text }) {
  return <div className="wf-output"><span>Phase Output</span><b>{text}</b></div>;
}

function Phase({ k, goTo }) {
  const p = PHASES[k];
  const [active, setActive] = useState(null);
  return (
    <>
      <SlideTitle kicker="Methodology | Workflow">Proposed Project Workflow</SlideTitle>
      <PhaseTabs current={k} goTo={goTo} />
      <Steps steps={p.steps} active={active} setActive={setActive} />
      <Output text={p.output} />
    </>
  );
}

/* Two-stage prediction diagram used in Phase B */
function TwoStage({ highlight }) {
  const [path, setPath] = useState("delayed");
  const on = (x) => (path === x ? " on" : " off");
  return (
    <div className={"twostage" + (highlight ? " lit" : "")}>
      <span className="lbl">Two-stage prediction</span>
      <div className="ts-box ts-data">Flight &amp; Weather Data</div>
      <i className="ts-down" />
      <div className="ts-box ts-s1"><small>STAGE 1</small><b>Classification</b><span>Status &amp; Probability</span></div>
      <div className="ts-fork"><i className={"l" + on("ontime")} /><i className={"r" + on("delayed")} /></div>
      <div className="ts-row">
        <button className={"ts-box ts-leaf" + on("ontime")} onClick={() => setPath("ontime")}><b>On-Time</b><span>≤ 15 min</span><small>No regression</small></button>
        <button className={"ts-box ts-leaf" + on("delayed")} onClick={() => setPath("delayed")}><b>Delayed</b><span>&gt; 15 min</span></button>
      </div>
      <div className={"ts-s2wrap" + on("delayed")}>
        <i className="ts-down" />
        <div className="ts-box ts-s2"><small>STAGE 2</small><b>Regression</b><span>Delay Duration (min)</span></div>
      </div>
    </div>
  );
}

export function PhaseA({ goTo }) { return <Phase k="A" goTo={goTo} />; }
export function PhaseC({ goTo }) { return <Phase k="C" goTo={goTo} />; }

export function PhaseB({ goTo }) {
  const p = PHASES.B;
  const [active, setActive] = useState(null);
  return (
    <>
      <SlideTitle kicker="Methodology | Workflow">Proposed Project Workflow</SlideTitle>
      <PhaseTabs current="B" goTo={goTo} />
      <div className="wf-b">
        <TwoStage highlight={active === 3} />
        <Steps steps={p.steps} active={active} setActive={setActive} list />
      </div>
      <Output text={p.output} />
    </>
  );
}
