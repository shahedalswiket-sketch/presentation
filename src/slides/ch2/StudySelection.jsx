// Presenter: Jood Alali
import React from "react";
import { Count, SlideTitle } from "../../components/ui.jsx";

const SOURCES = [["G", "Google Scholar"], ["S", "ScienceDirect"], ["I", "IEEE Xplore"], ["D", "DSE Record"]];
const TERMS = ["flight delay prediction", "flight delay detection", "flight recommendation", "machine learning"];

export default function StudySelection() {
  return (
    <>
      <SlideTitle kicker="2.2 Literature review · Search and selection">How we selected the studies</SlideTitle>
      <div className="sel">
        <div className="sel-left">
          <h4>Where we searched</h4>
          {SOURCES.map(([l, n], i) => (
            <div key={n} className="sel-src" style={{ animationDelay: i * 0.08 + "s" }}><span>{l}</span>{n}</div>
          ))}
          <h4 className="mt">Search terms</h4>
          <div className="sel-terms">{TERMS.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
        <div className="sel-right">
          <h4>How the studies were selected</h4>
          <div className="funnel">
            <div className="f-box f-in"><b><Count to={75} /></b><span>studies collected</span></div>
            <div className="f-arrow">
              <i />
              <div className="f-out"><b>−14</b><span>outside the project scope</span></div>
            </div>
            <div className="f-box f-final"><b><Count to={61} /></b><span>studies included in the review<small>published 2016 – 2026</small></span></div>
          </div>
        </div>
      </div>
    </>
  );
}
