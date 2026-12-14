// Presenter: Fatimah Alsayqal
// The diagram appears stage by stage. Next step colours the arrows being explained and fades the rest.
// Keys: → / ↓ / Space = next step (then next slide), ← / ↑ = previous step.
import React, { useEffect, useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";

const FLOWS = {
  prediction: {
    title: "Delay Prediction Flow",
    figure: "Figure 4.2: Sequence diagram of the delay prediction flow",
    parts: ["Passenger", "Mobile app", "FastAPI endpoints", "Data retrieval", "External sources", "Delay prediction", "Explanation (SHAP)"],
    msgs: [
      [0, 1, "1. Enter airline, flight number, date"],
      [1, 2, "2. POST /predict"],
      [2, 2, "3. Validate input"],
      [2, 3, "4. Get latest data for the flight"],
      [3, 4, "5. Request weather and flight status"],
      [4, 3, "6. Weather and status (or static data)", true],
      [3, 2, "7. Model input features", true],
      [2, 5, "8. Classify: delay > 15 min?"],
      [5, 2, "9. Status + probability", true],
      [2, 5, "10. Estimate delay duration"],
      [5, 2, "11. Delay in minutes", true],
      [2, 6, "12. Compute SHAP values"],
      [6, 2, "13. Top three factors", true],
      [2, 1, "14. Prediction result (JSON over HTTPS)", true],
      [1, 0, "15. Display status, delay and top factors", true],
    ],
    opt: { label: "opt [status = Delayed]", from: 9, to: 10 },
    stages: [
      { t: "Flight input", m: [0, 2], d: "The passenger enters the airline, flight number and date. The app sends them to FastAPI, which validates the input." },
      { t: "Data retrieval", m: [3, 6], d: "The latest weather and flight status are requested from external sources (static data if a source is unavailable) and turned into model input features." },
      { t: "Prediction", m: [7, 10], d: "The classifier predicts Delayed or On-time (> 15 min) with a probability. The orange box: the delay duration is estimated only when the flight is predicted Delayed." },
      { t: "Explanation & result", m: [11, 14], d: "SHAP returns the top three factors, and the full result is sent back over HTTPS and displayed to the passenger." },
    ],
    notes: [
      "Delay duration is estimated only if the flight is predicted as Delayed",
      "Top 3 factors (SHAP) are shown with every prediction",
    ],
  },
  recommendation: {
    title: "Travel Recommendation Flow",
    figure: "Figure 4.3: Sequence diagram of the travel recommendation flow",
    parts: ["Passenger", "Mobile app", "FastAPI endpoints", "Recommendation", "Travel options data", "Provider site / app"],
    msgs: [
      [0, 1, "1. See travel options (Delayed result)"],
      [1, 2, "2. GET /recommend"],
      [2, 3, "3. Request options (destination, time, class, budget)"],
      [3, 4, "4. Get available options"],
      [4, 3, "5. Live or simulated options", true],
      [3, 3, "6. Rule-based filtering"],
      [3, 2, "7. Filtered options, labelled", true],
      [2, 1, "8. Options (JSON over HTTPS)", true],
      [1, 0, "9. Display options", true],
      [0, 1, "10. Apply filters"],
      [1, 0, "11. Updated options", true],
      [0, 1, "12. Select an option"],
      [1, 5, "13. Open the option at its provider"],
    ],
    opt: { label: "opt [passenger filters]", from: 9, to: 10 },
    stages: [
      { t: "Request options", m: [0, 4], d: "After a Delayed result, the passenger asks for travel options. The request carries the destination, time, class and budget." },
      { t: "Filter & display", m: [5, 10], d: "Rule-based filtering by destination, time, class and budget. Simulated options are labelled. The orange box: the passenger can change the filters." },
      { t: "Select an option", m: [11, 12], d: "The passenger selects an option and the app opens it on the provider's site — there is no booking inside the app." },
    ],
    notes: [
      "Available only when the flight is predicted as Delayed",
      "Options are filtered by destination, time, class and budget",
      "The app opens the provider's site (no booking inside the app)",
    ],
  },
};

// Splits a long participant name over two lines.
function nameLines(p) {
  if (p.length <= 13 || !p.includes(" ")) return [p];
  const mid = p.length / 2;
  let best = -1;
  for (let i = 0; i < p.length; i++) if (p[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return [p.slice(0, best), p.slice(best + 1)];
}

const FONT = 17;           // message label size (viewBox units)
const charW = FONT * 0.54;   // rough width of one character

function Diagram({ flow, stage, all }) {
  const W = 900;
  const top = 66;
  const row = flow.msgs.length > 13 ? 31 : 35;
  const o = flow.opt;
  // Message y positions: extra room above the opt box for its label, a little after it,
  // and after a self-message (its loop goes below the line).
  const ys = [];
  let y = top + 22;
  flow.msgs.forEach(([a, b], i) => {
    if (i === o.from) y += 24;
    if (i > 0) {
      const [pa, pb] = flow.msgs[i - 1];
      y += row + (pa === pb ? 12 : 0) + (i === o.to + 1 ? 10 : 0);
    }
    ys.push(y);
  });
  const yOf = (i) => ys[i];
  const H = ys[ys.length - 1] + 30;
  const colW = W / flow.parts.length;
  const cx = (i) => colW * i + colW / 2;
  // Label x for an arrow, kept inside the diagram so it is never cut off at the edges.
  const labelX = (x1, x2, label) => {
    const half = (label.length * charW) / 2;
    return Math.min(Math.max((x1 + x2) / 2, half + 6), W - half - 6);
  };
  const cur = flow.stages[stage];
  const visible = (i) => all || i <= cur.m[1];
  const active = (i) => all || (i >= cur.m[0] && i <= cur.m[1]);
  const optShown = visible(o.from);
  const optActive = active(o.from);
  const ox1 = Math.min(cx(flow.msgs[o.from][0]), cx(flow.msgs[o.from][1])) - 40;
  const ox2 = Math.max(Math.max(cx(flow.msgs[o.from][0]), cx(flow.msgs[o.from][1])) + 40, ox1 + 240);
  const boxTop = yOf(o.from) - 50;
  const boxBottom = yOf(o.to) + 14;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="seq-svg">
      <defs>
        {["ink", "acc", "fade"].map((k) => (
          <marker key={k} id={"arr-" + k} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className={"mk-" + k} />
          </marker>
        ))}
      </defs>
      {flow.parts.map((p, i) => (
        <g key={p}>
          <line x1={cx(i)} x2={cx(i)} y1={top - 8} y2={H - 6} className="lifeline" />
          <rect x={cx(i) - colW / 2 + 4} y={4} width={colW - 8} height={48} rx={10} className={"part" + (i === 0 ? " first" : "")} />
          {(() => {
            const ls = nameLines(p);
            return (
              <text x={cx(i)} y={ls.length > 1 ? 24 : 33} textAnchor="middle" className="part-t">
                {ls.map((l, k) => <tspan key={k} x={cx(i)} dy={k ? 17 : 0}>{l}</tspan>)}
              </text>
            );
          })()}
        </g>
      ))}
      {optShown && (
        <g className={"opt" + (optActive ? "" : " faded")}>
          <rect x={ox1} y={boxTop} width={ox2 - ox1} height={boxBottom - boxTop} rx={6} />
          <rect x={ox1} y={boxTop} width={196} height={22} rx={4} className="opt-tag" />
          <text x={ox1 + 8} y={boxTop + 16} className="opt-t">{o.label}</text>
        </g>
      )}
      {flow.msgs.map(([a, b, label, ret], i) => {
        if (!visible(i)) return null;
        const y = yOf(i);
        const cls = active(i) ? (all ? "ink" : "acc") : "fade";
        if (a === b) {
          const x = cx(a);
          return (
            <g key={i} className={"msg " + cls}>
              <path d={`M${x} ${y - 7} h28 v14 h-26`} markerEnd={`url(#arr-${cls})`} />
              <text x={x + 34} y={y + 4}>{label}</text>
            </g>
          );
        }
        const x1 = cx(a), x2 = cx(b);
        return (
          <g key={i} className={"msg " + cls}>
            <line x1={x1} x2={x2 + (x2 > x1 ? -2 : 2)} y1={y} y2={y} strokeDasharray={ret ? "6 5" : ""} markerEnd={`url(#arr-${cls})`} />
            <text x={labelX(x1, x2, label)} y={y - 9} textAnchor="middle">{label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function SequenceSlide({ flowKey }) {
  const flow = FLOWS[flowKey];
  const [stage, setStage] = useState(0);
  const [all, setAll] = useState(false);
  const last = flow.stages.length - 1;

  const next = () => { if (all) return false; if (stage < last) { setStage(stage + 1); return true; } return false; };
  const prev = () => { if (all) { setAll(false); return true; } if (stage > 0) { setStage(stage - 1); return true; } return false; };

  useEffect(() => {
    const onKey = (e) => {
      if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { if (next()) e.preventDefault(); }
      else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { if (prev()) e.preventDefault(); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  const cur = flow.stages[stage];
  return (
    <>
      <SlideTitle kicker="4.2.5 Sequence diagrams">{flow.title}</SlideTitle>
      <div className="seq">
        <div className="seq-main">
          <Diagram flow={flow} stage={stage} all={all} />
          <ul className="seq-notes">{flow.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <aside className="seq-side">
          {all ? (
            <>
              <span className="lbl">Full diagram</span>
              <h3>All messages</h3>
              <p>{flow.figure}</p>
            </>
          ) : (
            <>
              <span className="lbl">Step {stage + 1} of {flow.stages.length}</span>
              <div className="seq-dots">{flow.stages.map((s, i) => <button key={s.t} className={i === stage ? "on" : i < stage ? "done" : ""} onClick={() => setStage(i)}>{i + 1}</button>)}</div>
              <h3 key={stage}>{cur.t}</h3>
              <span className="seq-range">Messages {cur.m[0] + 1}–{cur.m[1] + 1}</span>
              <p key={"d" + stage}>{cur.d}</p>
            </>
          )}
          <div className="seq-btns">
            <button className="btn ghost" onClick={prev} disabled={!all && stage === 0}>Back</button>
            <button className="btn primary" onClick={next} disabled={all || stage === last}>Next step →</button>
          </div>
          <button className="btn link" onClick={() => setAll(!all)}>{all ? "Back to steps" : "Show full diagram"}</button>
        </aside>
      </div>
    </>
  );
}

export function PredictionFlow() { return <SequenceSlide flowKey="prediction" />; }
export function RecommendationFlow() { return <SequenceSlide flowKey="recommendation" />; }
