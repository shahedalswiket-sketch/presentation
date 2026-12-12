// Presenter: Shahad Althuwaymir
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

const DATASETS = [["Raw FR24", 584014, 8], ["Raw FlightEra", 379139, 9], ["Engineered Weather", 42474, 49]];
const MAX = 584014;

export default function DatasetSource() {
  return (
    <>
      <SlideTitle kicker="AeroWise / Methodology">Dataset Source and Description</SlideTitle>
      <div className="ds-source">
        <span className="ds-badge"><Icon name="database" size={20} /> AirAware datasets</span>
        <span>Obtained directly from the study authors <sup>[2]</sup></span>
        <span className="ds-perm"><Icon name="shield" size={18} /> Permission for academic and research use</span>
      </div>
      <div className="ds-grid">
        <div className="panel">
          <h4>Dataset overview (before preprocessing)</h4>
          <table className="tbl">
            <thead><tr><th>Dataset</th><th>Records</th><th>Columns</th></tr></thead>
            <tbody>
              {DATASETS.map(([n, r, c], i) => (
                <tr key={n}>
                  <td><b>{n}</b><div className="mini-track"><i style={{ width: (r / MAX) * 100 + "%", animationDelay: i * 0.1 + "s" }} /></div></td>
                  <td className="num"><Count to={r} /></td>
                  <td className="num">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ds-colab"><Icon name="code" size={18} /> Google Colab: initial data exploration and analysis</p>
        </div>
        <div className="panel navy">
          <h4>Why this dataset?</h4>
          <ul className="ticks">
            <li>Saudi domestic flight context</li>
            <li>Scheduled and actual flight times</li>
            <li>Weather variables for delay prediction</li>
          </ul>
          <div className="ds-cover">
            <div><Icon name="plane" size={18} /><span><b>Flight coverage:</b> 2017–2023 | 3 airlines | 27 airports</span></div>
            <div><Icon name="cloud" size={18} /><span><b>Weather:</b> Jan 8 – Apr 10, 2023 | Temperature, wind, visibility, precipitation</span></div>
          </div>
        </div>
      </div>
      <p className="foot">[2] Predicting Flight Delays with Machine Learning: A Case Study from Saudi Arabian Airlines (2024). doi: 10.1155/2024/3385463</p>
    </>
  );
}
