// Presenter: Shahed Al Swiket
import React, { useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const FLOW = ["Splash", "Onboarding", "Home", "Flight details", "Prediction result", "Travel alternatives"];

const PIPELINE = [
  { icon: "code", t: "Build", s: "HTML · CSS · JavaScript", d: "Built from scratch as a high-fidelity, clickable prototype of the AeroWise mobile app." },
  { icon: "branch", t: "GitHub", s: "Version control", d: "The source code is kept in a GitHub repository, so every change is saved and tracked." },
  { icon: "triangle", t: "Vercel", s: "Deployment", d: "Vercel is linked to the GitHub repository and publishes the prototype as a live website." },
  { icon: "globe", t: "Live link", s: "aerowise-tan.vercel.app", d: "Anyone can open the prototype in a browser — on a phone, tablet or laptop." },
];

const DECISIONS = [
  "Delay probability, expected duration and the top 3 factors on the result page",
  "No technical terms for passengers",
  "Language and dark-mode switches in a fixed header on every screen",
  "Filters open as a pop-up",
];

const PALETTE = ["#111344", "#52154E", "#DAE0F2", "#EFE9E7"];

export default function PrototypeAbout() {
  const [step, setStep] = useState(0);
  const p = PIPELINE[step];
  return (
    <>
      <SlideTitle kicker="4.3 Prototype">The AeroWise Prototype</SlideTitle>
      <div className="proto">
        <div className="panel">
          <h4>What it is</h4>
          <p className="proto-what">A high-fidelity interactive prototype that shows the main user flow of AeroWise:</p>
          <div className="proto-flow">
            {FLOW.map((f, i) => (
              <React.Fragment key={f}>
                <span style={{ animationDelay: i * 0.07 + "s" }}>{f}</span>
                {i < FLOW.length - 1 && <i>→</i>}
              </React.Fragment>
            ))}
          </div>
          <div className="proto-feats">
            <span><Icon name="lang" size={18} /> Arabic (RTL) &amp; English (LTR)</span>
            <span><Icon name="palette" size={18} /> Light &amp; dark themes</span>
            <span><Icon name="phone" size={18} /> Illustrative sample data</span>
          </div>
          <h4 className="mt">Design decisions</h4>
          <ul className="ticks">{DECISIONS.map((d) => <li key={d}>{d}</li>)}</ul>
          <div className="swatches">{PALETTE.map((c) => <span key={c}><i style={{ background: c }} />{c}</span>)}</div>
        </div>
        <div className="panel navy">
          <h4>How it was built and published</h4>
          <div className="pipe">
            {PIPELINE.map((x, i) => (
              <React.Fragment key={x.t}>
                <button className={"pipe-step" + (i === step ? " on" : i < step ? " done" : "")} onClick={() => setStep(i)}>
                  <span><Icon name={x.icon} size={24} /></span>
                  <b>{x.t}</b>
                  <small>{x.s}</small>
                </button>
                {i < PIPELINE.length - 1 && <i className="pipe-line" />}
              </React.Fragment>
            ))}
          </div>
          <div className="pipe-detail" key={step}>
            <b>{p.t}</b>
            <p>{p.d}</p>
          </div>
          <button className="btn light" onClick={() => setStep((step + 1) % PIPELINE.length)}>Next →</button>
        </div>
      </div>
    </>
  );
}
