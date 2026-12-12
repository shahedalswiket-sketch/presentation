import React from "react";
import { SlideTitle } from "../../components/ui.jsx";

const REFS = [
  "[1] GASTAT, “Air Transport Statistics Publication 2025,” May 2026.",
  "[2] M. Alfarhood et al., “Predicting flight delays with machine learning: A case study from Saudi Arabian Airlines,” Int. J. Aerospace Eng., 2024. doi: 10.1155/2024/3385463",
  "[4] Saudi Vision 2030, “National Transformation Program.”",
  "[33] J. Pineda-Jaramillo et al., “Integrating multiple data sources for improved flight delay prediction using explainable ML,” RTBM, 2024.",
  "[48] F. T. Chowdhury et al., “Flight delay prediction using machine learning and explainable AI,” Case Studies on Transport Policy, 2026.",
  "[51] A. J. Shelke et al., “FlightSense: An end-to-end MLOps platform for real-time flight delay prediction,” arXiv, 2026.",
  "[85] I. Sommerville, Software Engineering, 10th ed. Pearson, 2016.",
  "[87] Flutter, “FAQ,” Flutter Documentation.",
];

export default function References() {
  return (
    <>
      <SlideTitle kicker="References">Key sources</SlideTitle>
      <ol className="refs">{REFS.map((r) => <li key={r}>{r}</li>)}</ol>
      <p className="foot">The full reference list is in the proposal report.</p>
    </>
  );
}
