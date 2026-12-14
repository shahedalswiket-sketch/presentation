// Figure 4.1 (System architecture) rebuilt in the presentation theme, so parts can be clicked and highlighted.
import React, { useEffect, useRef, useState } from "react";
import { Icon } from "./ui.jsx";

export const DESIGN_W = 1100;
export const DESIGN_H = 662;

/* Scales a fixed-size design to fit its container. */
export function FitBox({ w, h, children, className = "" }) {
  const ref = useRef(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(() => setS(Math.min(el.clientWidth / w, el.clientHeight / h)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <div ref={ref} className={"fitbox " + className}>
      <div style={{ width: w, height: h, transform: `scale(${s})` }}>{children}</div>
    </div>
  );
}

/* The figure on its slide, or filling the whole screen in full view (Esc or the button closes it). */
export function ArchFrame({ full, onClose, children }) {
  useEffect(() => {
    if (!full) return;
    const k = (e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  }, [full, onClose]);
  return (
    <div className={"arch-frame" + (full ? " full" : "")}>
      {full && <button className="live-close" onClick={onClose}><Icon name="x" size={18} /> Back to slide</button>}
      <FitBox w={DESIGN_W} h={DESIGN_H} className="arch-fit">{children}</FitBox>
    </div>
  );
}

export function FullViewButton({ onClick }) {
  return <button className="btn primary arch-fullbtn" onClick={onClick}><Icon name="zoom" size={18} /> Full view</button>;
}

/* What each part does — shown when it is selected. */
export const PARTS = {
  ext: { t: "External systems", d: "Weather and flight-status sources, reached through APIs or permitted scraping.", r: "FR-02" },
  pres: { t: "Presentation layer", d: "Mobile application (Flutter + Dart) in Arabic and English, RTL and LTR. Collects flight details and shows the results.", r: "FR-01, FR-03 – FR-09" },
  "pres-lang": { t: "Language Selection", d: "Lets the passenger switch between Arabic and English.", r: "Arabic / English" },
  "pres-input": { t: "Flight Input", d: "The passenger enters the airline, flight number and date.", r: "FR-01" },
  "pres-pred": { t: "Prediction and Explanation View", d: "Shows delay status, probability, expected minutes and the top three factors.", r: "FR-03, FR-04, FR-05" },
  "pres-recs": { t: "Recommendations and Filters View", d: "Shows alternative flights, hotels and transport, with filters.", r: "FR-06 to FR-09" },
  https: { t: "HTTPS requests and JSON responses", d: "The app and the backend talk over HTTPS and exchange JSON.", r: "NFR-11" },
  app: { t: "Application layer", d: "Backend services in Python + FastAPI with documented API endpoints.", r: "NFR-10" },
  api: { t: "FastAPI Endpoints", d: "Receive requests, validate inputs, return clear errors, and route each request to its service.", r: "NFR-09" },
  "svc-data": { t: "Data Retrieval Service", d: "Gets the latest weather and flight status; falls back to static data if a source is down.", r: "FR-02, NFR-09" },
  "svc-pred": { t: "Delay Prediction Service", d: "Classifier for delays over 15 minutes; regressor for the minutes when Delayed.", r: "FR-03, FR-04" },
  "svc-exp": { t: "Explanation Service", d: "Calculates SHAP values and returns the top three factors.", r: "FR-05, NFR-08" },
  "svc-rec": { t: "Recommendation Service", d: "Context-aware, rule-based filtering of flights, hotels and transport.", r: "FR-06 to FR-09" },
  data: { t: "Data layer", d: "Holds the deployed models and the travel options data used by the services.", r: "" },
  models: { t: "Deployed ML Models", d: "The selected classifier and regressor exported from offline development.", r: "" },
  travel: { t: "Travel Options Data", d: "Live or simulated travel options, clearly labelled.", r: "NFR-12" },
  offline: { t: "Offline Model Development", d: "Google Colab: historical flight and weather data, training, evaluation and selection.", r: "" },
  "ext-weather": { t: "Weather Forecast Source", d: "External weather data, through APIs or permitted scraping.", r: "FR-02" },
  "ext-flight": { t: "Flight Status Source", d: "External flight-status data, through APIs or permitted scraping.", r: "FR-02" },
  "ext-travel": { t: "Travel Option Sources", d: "Alternative flights, nearby hotels and ground transport.", r: "FR-06 – FR-08" },
};

const CHILDREN = {
  pres: ["pres-lang", "pres-input", "pres-pred", "pres-recs"],
  app: ["api", "svc-data", "svc-pred", "svc-exp", "svc-rec"],
  data: ["models", "travel"],
  ext: ["ext-weather", "ext-flight"],
};

const Ctx = React.createContext({ cls: (id, b) => b, onSelect: null });

function P({ id, base, children }) {
  const { cls, onSelect } = React.useContext(Ctx);
  return (
    <div className={cls(id, base)} onClick={onSelect ? (e) => { e.stopPropagation(); onSelect(id); } : undefined} role={onSelect ? "button" : undefined}>
      {children}
    </div>
  );
}
const Box = ({ id, t, s }) => <P id={id} base="ad-box"><b>{t}</b>{s && <small>{s}</small>}</P>;

export default function ArchDiagram({ active = [], selected, onSelect, warn = false, infoSlot = null, dim = true }) {
  const any = dim && active.length > 0;
  // A layer that contains a highlighted box stays visible (only its other boxes fade).
  const holds = (id) => (CHILDREN[id] || []).some((c) => active.includes(c));
  const cls = (id, base) =>
    base + (active.includes(id) ? (warn ? " hl warn" : " hl") : holds(id) ? "" : any ? " dim" : "") + (selected === id ? " ad-sel" : "");
  return (
    <Ctx.Provider value={{ cls, onSelect }}>
    <div className={"ad" + (onSelect ? " clickable" : "")}>
      {/* left: external systems */}
      <div className="ad-ext left">
        <P id="ext" base="ad-extwrap">
          <span className="ad-ttl">External systems</span>
          <em>APIs or permitted scraping</em>
          <Box id="ext-weather" t="Weather Forecast Source" />
          <Box id="ext-flight" t="Flight Status Source" />
        </P>
        <i className="ad-h-arrow" />
        {infoSlot}
      </div>

      {/* centre: the four layers */}
      <div className="ad-mid">
        <P id="pres" base="ad-layer l-pres">
          <span className="ad-ttl">Presentation layer</span>
          <em>Mobile application (Flutter + Dart), Arabic and English, RTL and LTR</em>
          <div className="ad-row4">
            <Box id="pres-lang" t="Language Selection" s="Arabic / English" />
            <Box id="pres-input" t="Flight Input" s="FR-01" />
            <Box id="pres-pred" t="Prediction and Explanation View" s="FR-03, FR-04, FR-05" />
            <Box id="pres-recs" t="Recommendations and Filters View" s="FR-06 to FR-09" />
          </div>
        </P>
        <P id="https" base="ad-link"><span>⇅</span> HTTPS requests and JSON responses (NFR-11)</P>
        <P id="app" base="ad-layer l-app">
          <span className="ad-ttl">Application layer</span>
          <em>Backend services (Python + FastAPI), documented API endpoints (NFR-10)</em>
          <P id="api" base="ad-box ad-api"><b>FastAPI Endpoints: receive requests, validate inputs, handle errors (NFR-09)</b></P>
          <div className="ad-down4"><i /><i /><i /><i /></div>
          <div className="ad-row4">
            <Box id="svc-data" t="Data Retrieval Service" s="Weather + flight status · Static fallback · FR-02, NFR-09" />
            <Box id="svc-pred" t="Delay Prediction Service" s="Classifier: > 15 min · Regressor: minutes · FR-03, FR-04" />
            <Box id="svc-exp" t="Explanation Service" s="SHAP: top 3 factors · FR-05, NFR-08" />
            <Box id="svc-rec" t="Recommendation Service" s="Context-aware, rule-based filtering · FR-06 to FR-09" />
          </div>
        </P>
        <div className="ad-down4 between"><span /><i /><i /><i /></div>
        <P id="data" base="ad-layer l-data">
          <span className="ad-ttl">Data layer</span>
          <div className="ad-row4">
            <span />
            <P id="models" base="ad-box span2"><b>Deployed ML Models</b><small>Selected classifier and regressor</small></P>
            <Box id="travel" t="Travel Options Data" s="Live or simulated, labelled (NFR-12)" />
          </div>
        </P>
        <div className="ad-export"><i /> Exported trained models</div>
        <P id="offline" base="ad-layer l-off">
          <span className="ad-ttl">Offline model development</span>
          <em>Google Colab: historical flight and weather data, training, evaluation, selection</em>
        </P>
      </div>

      {/* right: external travel sources */}
      <div className="ad-ext right">
        <i className="ad-h-arrow rev" />
        <P id="ext-travel" base="ad-extwrap">
          <span className="ad-ttl">External systems</span>
          <div className="ad-box"><b>Travel Option Sources</b><small>Alternative flights · Nearby hotels · Ground transport</small></div>
        </P>
      </div>
    </div>
    </Ctx.Provider>
  );
}

export function PartInfo({ id }) {
  const p = PARTS[id];
  if (!p) return null;
  return (
    <div className="ad-info" key={id}>
      <span className="lbl">Selected</span>
      <h3>{p.t}</h3>
      <p>{p.d}</p>
      {p.r && <span className="ad-req">{p.r}</span>}
    </div>
  );
}

export { Icon };
