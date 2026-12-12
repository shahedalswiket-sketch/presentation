// Presenter: Shahed Al Swiket — the full prototype, embedded inside the slide.
import React, { useEffect, useRef, useState } from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";
import { PROTOTYPE_URL } from "../../config.js";

// "?embed" switches the prototype to its tidy in-slide layout (public/prototype/css/embed.css),
// and "theme=" makes its page follow the deck's light/dark theme instead of the computer's setting.
// (Styles can't be injected into the frame from here: browsers block that when the deck is opened as a file.)
export default function PrototypeLive() {
  const [key, setKey] = useState(0);
  const [full, setFull] = useState(false);
  const [theme, setTheme] = useState("light");
  const ref = useRef(null);

  useEffect(() => {
    const vp = ref.current?.closest(".viewport");
    if (!vp) return;
    const read = () => setTheme(vp.dataset.theme === "dark" ? "dark" : "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(vp, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  return (
    <>
      <div className="title-row">
        <SlideTitle kicker="4.3 Prototype">Live Prototype</SlideTitle>
        <div className="live-actions">
          <button className="btn ghost" onClick={() => setKey(key + 1)}><Icon name="refresh" size={18} /> Restart</button>
          <button className="btn primary" onClick={() => setFull(true)}><Icon name="zoom" size={18} /> Full view</button>
        </div>
      </div>
      <div ref={ref} className={"live-frame noswipe" + (full ? " full" : "")}>
        {full && <button className="live-close" onClick={() => setFull(false)}><Icon name="x" size={18} /> Back to slide</button>}
        <iframe key={key + theme} src={`${PROTOTYPE_URL}?embed&theme=${theme}`} title="AeroWise prototype" />
      </div>
    </>
  );
}
