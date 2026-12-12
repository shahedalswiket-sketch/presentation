import React, { useEffect, useState } from "react";

/* ---------- Icons (24×24 line icons) ---------- */
const PATHS = {
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  brain: "M9.5 4A3 3 0 0 0 6.6 6.3 3 3 0 0 0 4.5 11a3 3 0 0 0 1.2 5 3 3 0 0 0 3.8 3.8V4zM14.5 4a3 3 0 0 1 2.9 2.3 3 3 0 0 1 2.1 4.7 3 3 0 0 1-1.2 5 3 3 0 0 1-3.8 3.8V4zM14.5 9h2M14.5 14h2.5M7 9h2.5M7 14h2.5",
  clipboard: "M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M8 11.5l1.5 1.5L12 10.5M8 16.5l1.5 1.5L12 15.5M14 12h3M14 17h3",
  phone: "M7 2.5h10v19H7zM11 18.5h2",
  refresh: "M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  bag: "M6 7h12l1 14H5zM9 7a3 3 0 0 1 6 0",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M7 7l10 10M17 7L7 17",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  bed: "M3 6v13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6M7 12.5h.01",
  car: "M4 16v-4l2-5h12l2 5v4zM4 16v2h3v-2M17 16v2h3v-2M7.5 13h.01M16.5 13h.01",
  cloud: "M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 18z",
  alert: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16h.01",
  chart: "M4 20V10M10 20V4M16 20v-7M2 20h20",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  lang: "M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 3-2 6-6 8M13 21l4-10 4 10M14.5 17h5",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  branch: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 6-12 3-12 9",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9z",
  triangle: "M12 4l9 16H3z",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  flask: "M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  filter: "M3 5h18l-7 8v6l-4 2v-8z",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  swap: "M4 8h15l-3-3M20 16H5l3 3",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  book: "M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  palette: "M12 3a9 9 0 0 0 0 18c1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5zM7.5 11h.01M10 7h.01M15 7h.01",
  done: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6",
  split: "M4 5h16M4 12h10M4 19h6",
  merge: "M7 4v6a4 4 0 0 0 4 4h6M14 11l3 3-3 3M7 20v-3",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  zoom: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M8 11h6M11 8v6",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  map: "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

export function Icon({ name, size = 22, stroke = 1.8, ...rest }) {
  if (name === "plane") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} {...rest}>
        <path d="M21 15.5v-1.6l-7.5-4.6V4a1.5 1.5 0 0 0-3 0v5.3L3 13.9v1.6l7.5-2.3V18l-2 1.5V21l3.5-1 3.5 1v-1.5l-2-1.5v-4.8z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <path d={PATHS[name] || ""} />
    </svg>
  );
}

export function Logo({ size = 34 }) {
  return (
    <span className="logo" style={{ width: size, height: size }}>
      <Icon name="plane" size={size * 0.58} style={{ transform: "rotate(45deg)" }} />
    </span>
  );
}

/* ---------- Animated number ---------- */
export function useCount(target, ms = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf, start;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / ms);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function Count({ to, dec = 0, pre = "", suf = "" }) {
  const v = useCount(to);
  return <>{pre}{v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}{suf}</>;
}

/* ---------- Slide heading ---------- */
export function SlideTitle({ kicker, children, lead }) {
  return (
    <header className="stitle">
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{children}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

/* ---------- Segmented control ---------- */
export function Seg({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map(([k, label]) => (
        <button key={k} className={value === k ? "on" : ""} onClick={() => onChange(k)}>{label}</button>
      ))}
    </div>
  );
}

/* ---------- Bullet list ---------- */
export function Bullets({ items, className = "" }) {
  return (
    <ul className={"bullets " + className}>
      {items.map((t, i) => <li key={i} style={{ animationDelay: 0.1 + i * 0.07 + "s" }}>{t}</li>)}
    </ul>
  );
}

/* ---------- Image that opens full screen on click ---------- */
export function ZoomImage({ src, alt, className = "" }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") { e.stopPropagation(); setOpen(false); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  }, [open]);
  return (
    <>
      <button className={"zoomimg " + className} onClick={() => setOpen(true)} aria-label={"Enlarge " + alt}>
        <img src={src} alt={alt} />
        <span className="zoomhint"><Icon name="zoom" size={16} /> Click to enlarge</span>
      </button>
      {open && (
        <div className="lightbox" onClick={() => setOpen(false)}>
          <img src={src} alt={alt} />
          <span>Click anywhere or press Esc to close</span>
        </div>
      )}
    </>
  );
}
