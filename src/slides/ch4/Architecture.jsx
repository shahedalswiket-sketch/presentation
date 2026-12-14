// Presenter: Zahra Alabdulwahab
// Figure 4.1 rebuilt in the presentation theme: click any layer or box to explain it.
// The header is kept short so the figure can be as large as possible; "Full view" fills the whole screen.
import React, { useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";
import ArchDiagram, { ArchFrame, FullViewButton, PartInfo } from "../../components/ArchDiagram.jsx";

export default function Architecture() {
  const [sel, setSel] = useState("app");
  const [full, setFull] = useState(false);
  return (
    <>
      <div className="title-row arch-head">
        <SlideTitle kicker="4.2.1 System Design">System Architecture</SlideTitle>
        <p className="arch-cap"><b>Figure 4.1:</b> Four layers: Presentation, Application, Data, and Offline Model Development</p>
        <FullViewButton onClick={() => setFull(true)} />
      </div>
      <ArchFrame full={full} onClose={() => setFull(false)}>
        <ArchDiagram selected={sel} onSelect={setSel} active={[sel]} dim={false} infoSlot={<PartInfo id={sel} />} />
      </ArchFrame>
    </>
  );
}
