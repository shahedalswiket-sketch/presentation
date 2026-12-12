// Presenter: Jood Alali
import React, { useState } from "react";
import { Count, SlideTitle } from "../../components/ui.jsx";

const YEARS = [[2016, 1], [2017, 2], [2018, 2], [2019, 2], [2020, 5], [2021, 5], [2022, 3], [2023, 8], [2024, 18], [2025, 10], [2026, 5]];
const MAX = 18;

export default function PublicationYears() {
  const [hover, setHover] = useState(null);
  return (
    <>
      <SlideTitle kicker="2.2 Literature review · Publication years">Most of the reviewed studies are recent</SlideTitle>
      <div className="years">
        <div className="years-chart">
          <div className="years-head">
            <h4>Reviewed studies per year of publication (n = 61)</h4>
            <div className="legend"><span><i className="old" />2016 – 2020</span><span><i className="new" />2021 – 2026</span></div>
          </div>
          <div className="bars">
            {YEARS.map(([y, n], i) => (
              <div key={y} className={"bar-col" + (hover === i ? " hover" : "")} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <b>{n}</b>
                <i className={y >= 2021 ? "new" : "old"} style={{ height: (n / MAX) * 100 + "%", animationDelay: i * 0.05 + "s" }} />
                <span>{y}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="years-side">
          <div className="ys navy"><b><Count to={80} suf="%" /></b><p>of the studies were published from 2021 to 2026 (49 of 61)</p></div>
          <div className="ys"><b><Count to={18} /></b><p>studies from 2024, the peak year</p></div>
        </div>
      </div>
    </>
  );
}
