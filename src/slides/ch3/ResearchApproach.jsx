// Presenter: Zahra Khalfan
import React, { useEffect, useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";

const CYCLE = [
  ["database", "Data Preparation"],
  ["brain", "Prediction Models"],
  ["clipboard", "Recommendations"],
  ["phone", "Mobile Application"],
];

export default function ResearchApproach() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % 5), 1400);
    return () => clearInterval(t);
  }, [auto]);
  const pick = (i) => { setAuto(false); setActive(i); };

  return (
    <>
      <SlideTitle kicker="Methodology">Development and Research Approach</SlideTitle>
      <div className="appr">
        <div className="appr-card navy">
          <Icon name="refresh" size={26} />
          <h3>Agile Methodology</h3>
          <p>Incremental and iterative development through short development cycles.</p>
        </div>
        <div className="appr-card">
          <Icon name="users" size={26} />
          <h3>Why Agile?</h3>
          <ul>
            <li>Interdependent system components</li>
            <li>Independent component development and evaluation</li>
            <li>Continuous improvement and flexibility</li>
          </ul>
        </div>
        <div className="appr-card plum">
          <Icon name="flask" size={26} />
          <h3>Experimental Research Approach</h3>
          <p>Compare prediction models and select the best-performing model for each task.</p>
        </div>
      </div>
      <div className="cycle">
        <div className="cycle-row">
          {CYCLE.map(([icon, t], i) => (
            <React.Fragment key={t}>
              <button className={"cycle-box" + (active === i ? " on" : "")} onClick={() => pick(i)}>
                <span><Icon name={icon} size={30} /></span>
                <b>{t}</b>
              </button>
              {i < CYCLE.length - 1 && <i className="cycle-arrow">→</i>}
            </React.Fragment>
          ))}
        </div>
        <div className="cycle-loop">
          <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
            <path d="M875 0 V40 H125 V2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="8 7" vectorEffect="non-scaling-stroke" />
            <path d="M117 12 L125 0 L133 12" fill="none" stroke="currentColor" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <button className={"cycle-refine" + (active === 4 ? " on" : "")} onClick={() => pick(4)}>
            <Icon name="refresh" size={22} /> Continuous Refinement
          </button>
        </div>
      </div>
    </>
  );
}
