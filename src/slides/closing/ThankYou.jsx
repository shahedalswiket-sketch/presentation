import React from "react";
import { Logo } from "../../components/ui.jsx";
import { TEAM } from "../../data/team.js";

export default function ThankYou() {
  return (
    <div className="cover end">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="cover-text center">
        <Logo size={64} />
        <h1>Thank you</h1>
        <p className="lead">Questions are welcome</p>
        <div className="team">{TEAM.map((n) => <span key={n}>{n}</span>)}</div>
        <p className="cover-meta">Supervised by <b>Dr. Asma Al Shammari</b></p>
      </div>
    </div>
  );
}
