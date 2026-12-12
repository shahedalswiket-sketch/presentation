// Presenter: Fatima Alhashim
import React from "react";
import { Count, Icon, SlideTitle } from "../../components/ui.jsx";

export default function Background() {
  return (
    <>
      <SlideTitle kicker="Introduction & Background">Air travel in Saudi Arabia continues to grow.</SlideTitle>
      <div className="bg-stats">
        <div className="bg-stat">
          <Icon name="users" size={26} />
          <b><Count to={59.3} dec={1} suf="M" /></b>
          <span>Domestic passengers in 2024 <sup>[1]</sup></span>
        </div>
        <div className="bg-stat navy">
          <Icon name="trend" size={26} />
          <b><Count to={65.1} dec={1} suf="M" /></b>
          <span>Domestic passengers in 2025 <sup>[1]</sup></span>
        </div>
        <div className="bg-stat plum">
          <Icon name="clock" size={26} />
          <b><Count to={40} suf="%" /></b>
          <span>Of flights in a Saudi study were delayed <sup>[2]</sup></span>
        </div>
      </div>
      <div className="bg-note">
        <div className="donut" style={{ "--p": 40 }}><span>40%</span></div>
        <p>Flight delays affect travel plans. <b>Early predictions</b> and <b>suitable travel alternatives</b> can help passengers make better decisions.</p>
      </div>
    </>
  );
}
