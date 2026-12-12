import React, { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "./slides/index.js";
import { CHAPTERS } from "./data/team.js";
import { Icon, Logo } from "./components/ui.jsx";

// The slide is designed at 1280 × 800 (16:10) and scaled to fit any laptop or iPad screen.
const W = 1280;
const H = 800;

function startIndex() {
  const n = parseInt((location.hash.match(/^#s(\d+)$/) || [])[1], 10);
  return n >= 1 && n <= SLIDES.length ? n - 1 : 0;
}

export default function App() {
  const [index, setIndex] = useState(startIndex);
  const [dir, setDir] = useState(1);
  const [scale, setScale] = useState(1);
  const [overview, setOverview] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("aw-theme") || "light"; } catch { return "light"; }
  });
  const touch = useRef(null);

  const go = useCallback((n) => {
    setIndex((cur) => {
      const next = Math.max(0, Math.min(SLIDES.length - 1, n));
      setDir(next >= cur ? 1 : -1);
      return next;
    });
    setOverview(false);
  }, []);

  // Let a slide jump to another slide by its id (used by Outline and the workflow phases).
  const goTo = useCallback((id) => {
    const n = SLIDES.findIndex((s) => s.id === id);
    if (n >= 0) go(n);
  }, [go]);

  useEffect(() => { try { history.replaceState(null, "", "#s" + (index + 1)); } catch {} }, [index]);
  useEffect(() => { try { localStorage.setItem("aw-theme", theme); } catch {} }, [theme]);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const toggleFull = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.().catch(() => {});
    } catch {}
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented) return;
      const k = e.key;
      if (["ArrowRight", "PageDown", " "].includes(k)) { e.preventDefault(); go(index + 1); }
      else if (["ArrowLeft", "PageUp"].includes(k)) { e.preventDefault(); go(index - 1); }
      else if (k === "Home") go(0);
      else if (k === "End") go(SLIDES.length - 1);
      else if (k === "Escape") setOverview(false);
      else if (k.toLowerCase() === "o") setOverview((v) => !v);
      else if (k.toLowerCase() === "t") setTheme((t) => (t === "light" ? "dark" : "light"));
      else if (k.toLowerCase() === "f") toggleFull();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const slide = SLIDES[index];
  const Slide = slide.component;
  const chapter = CHAPTERS[slide.chapter];

  return (
    <div
      className="viewport"
      data-theme={theme}
      onTouchStart={(e) => (touch.current = [e.touches[0].clientX, e.touches[0].clientY])}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest(".noswipe")) go(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div className="topbar">
          <div className="brandbar">
            <Logo size={32} />
            <b>AeroWise</b>
            {chapter.title && <span className="chapchip">{chapter.short} · {chapter.title}</span>}
          </div>
          <div className="deck-tools">
            {slide.presenter && <span className="presenter">{slide.presenter}</span>}
            <button className="iconbtn" onClick={() => setTheme(theme === "light" ? "dark" : "light")} title="Light / dark (T)" aria-label="Toggle theme">
              {theme === "light" ? "☾" : "☀"}
            </button>
            <button className="iconbtn" onClick={() => setOverview(!overview)} title="All slides (O)" aria-label="All slides">▦</button>
            <button className="iconbtn" onClick={toggleFull} title="Full screen (F)" aria-label="Full screen">⛶</button>
          </div>
        </div>

        <main className={"slide" + (slide.bare ? " bare" : "")} key={index} style={{ "--dir": dir }}>
          <Slide goTo={goTo} />
        </main>

        <footer className="bottombar">
          <button className="navbtn" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide"><Icon name="back" size={20} stroke={2.4} /></button>
          <div className="progress">
            {SLIDES.map((s, j) => (
              <button
                key={s.id}
                className={"pip" + (j === index ? " on" : j < index ? " done" : "")}
                onClick={() => go(j)}
                title={`${j + 1}. ${s.title}${s.presenter ? " — " + s.presenter : ""}`}
                aria-label={`Slide ${j + 1}`}
              />
            ))}
          </div>
          <span className="counter">{index + 1} / {SLIDES.length}</span>
          <button className="navbtn" onClick={() => go(index + 1)} disabled={index === SLIDES.length - 1} aria-label="Next slide"><Icon name="next" size={20} stroke={2.4} /></button>
        </footer>

        {overview && (
          <div className="overview">
            <div className="ovhead"><b>All slides</b><span>Click a slide to open it · Esc to close</span></div>
            <div className="ovgrid">
              {SLIDES.map((s, j) => (
                <button key={s.id} className={`ovcard ch${s.chapter}` + (j === index ? " on" : "")} onClick={() => go(j)}>
                  <span>{j + 1}</span>
                  <b>{s.title}</b>
                  {s.presenter && <em>{s.presenter}</em>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
