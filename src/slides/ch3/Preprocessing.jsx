// Presenter: Shahad Althuwaymir
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const PLANNED = [
  "Treat missing values; remove duplicates",
  "Standardize, integrate and filter flight data",
  "Create targets; match weather data",
  "Engineer, select and validate features",
  "Balance training classes if needed",
];

export default function Preprocessing() {
  return (
    <>
      <SlideTitle kicker="AeroWise / Methodology">Data Preprocessing and Splitting</SlideTitle>
      <div className="pp">
        <div className="panel">
          <h4><span className="status done">Completed</span> Initial analysis</h4>
          <table className="tbl">
            <thead><tr><th>Dataset</th><th>Records with missing values</th></tr></thead>
            <tbody>
              <tr><td><b>Raw FR24</b></td><td className="num"><Count to={2.07} dec={2} suf="%" /></td></tr>
              <tr><td><b>Raw FlightEra</b></td><td className="num"><Count to={2.42} dec={2} suf="%" /></td></tr>
            </tbody>
          </table>
          <h4 className="mt"><span className="status next">Next semester</span> Planned preprocessing</h4>
          <ol className="pp-steps">{PLANNED.map((t, i) => <li key={t} style={{ animationDelay: i * 0.07 + "s" }}><span>{i + 1}</span>{t}</li>)}</ol>
        </div>
        <div className="pp-right">
          <div className="panel">
            <h4>Planned stratified random split</h4>
            <div className="split">
              <i style={{ flex: 70 }}><b>70%</b>Training</i>
              <i style={{ flex: 15 }}><b>15%</b>Validation</i>
              <i style={{ flex: 15 }}><b>15%</b>Testing</i>
            </div>
            <ul className="split-key">
              <li><b>70% Training:</b> the models learn from this data.</li>
              <li><b>15% Validation:</b> used to compare and tune the models.</li>
              <li><b>15% Testing:</b> unseen data for the final evaluation.</li>
            </ul>
            <p className="sm">The 70 / 15 / 15 ratios are based on previous studies. Stratified, so each part keeps the same class proportions.</p>
          </div>
          <div className="panel soft">
            <h4>Prediction targets</h4>
            <div className="target"><span><Icon name="split" size={20} /></span><div><b>Classification</b><p>delayed (&gt;15 min) or on-time</p></div></div>
            <div className="target"><span><Icon name="clock" size={20} /></span><div><b>Regression</b><p>delay duration in minutes</p></div></div>
            <p className="sm">Regression uses actually delayed flights.</p>
          </div>
        </div>
      </div>
    </>
  );
}
