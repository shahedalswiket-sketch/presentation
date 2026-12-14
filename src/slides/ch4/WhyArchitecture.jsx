// Presenter: Zahra Alabdulwahab
// Each point lights up the part of the architecture it talks about.
// Keys: → / clicker = next point (then next slide), ← = previous point.
import React, { useEffect, useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";
import ArchDiagram, { ArchFrame, FullViewButton } from "../../components/ArchDiagram.jsx";

const POINTS = [
  { t: "Models run on the backend, keeping the mobile app lightweight", parts: ["app", "models"] },
  { t: "Models can be updated without changing the app", parts: ["models", "offline"] },
  { t: "Modular services can be developed and tested separately", parts: ["svc-data", "svc-pred", "svc-exp", "svc-rec"] },
  { t: "Trade-off: needs internet and backend availability", parts: ["https", "app"], warn: true },
  { t: "Response time: ≤ 3 s for 48 of 50 requests (NFR-05)", parts: ["pres", "https", "api"] },
];

export default function WhyArchitecture() {
  const [on, setOn] = useState(0);
  const [full, setFull] = useState(false);
  const last = POINTS.length - 1;

  useEffect(() => {
    const onKey = (e) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key) && on < last) { e.preventDefault(); setOn(on + 1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) && on > 0) { e.preventDefault(); setOn(on - 1); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [on, last]);

  const p = POINTS[on];
  return (
    <>
      <div className="title-row arch-head">
        <SlideTitle kicker="4.2.1 System Design">Why This Architecture?</SlideTitle>
        <FullViewButton onClick={() => setFull(true)} />
      </div>
      <ArchFrame full={full} onClose={() => setFull(false)}>
        <ArchDiagram active={p.parts} warn={p.warn} />
      </ArchFrame>
      <ol className="why-points">
        {POINTS.map((x, i) => (
          <li key={x.t}>
            <button className={(on === i ? "on" : "") + (x.warn ? " warn" : "")} onClick={() => setOn(i)}>
              <span>{i + 1}</span>{x.t}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
