// Presenter: Zahra Alabdulwahab
// Figure 4.1 rebuilt in the presentation theme: click any layer or box to explain it.
import React, { useState } from "react";
import { SlideTitle } from "../../components/ui.jsx";
import ArchDiagram, { DESIGN_H, DESIGN_W, FitBox, PartInfo } from "../../components/ArchDiagram.jsx";

export default function Architecture() {
  const [sel, setSel] = useState("app");
  return (
    <>
      <SlideTitle kicker="4.2.1 System Design">System Architecture</SlideTitle>
      <FitBox w={DESIGN_W} h={DESIGN_H} className="arch-fit">
        <ArchDiagram selected={sel} onSelect={setSel} active={[sel]} dim={false} infoSlot={<PartInfo id={sel} />} />
      </FitBox>
      <p className="arch-cap"><b>Figure 4.1:</b> System architecture <span>Four layers: Presentation, Application, Data, and Offline Model Development</span></p>
    </>
  );
}
