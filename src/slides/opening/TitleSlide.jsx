import React from "react";
import { Icon, Logo } from "../../components/ui.jsx";

const QUESTIONS = [
  ["plane", "Will my flight be delayed?"],
  ["clock", "By how many minutes?"],
  ["bed", "What are my options?"],
];

export default function TitleSlide() {
  return (
    <div className="cover">
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="cover-cards">
        {QUESTIONS.map(([icon, text], i) => (
          <div key={text} className="qcard" style={{ animationDelay: 0.2 + i * 0.15 + "s" }}>
            <Icon name={icon} size={22} /> <span>{text}</span>
          </div>
        ))}
      </div>
      <div className="cover-text">
        <div className="cover-brand"><Logo size={48} /><span>AeroWise</span></div>
        <h1>Flight Delay Prediction and Passenger Decision Support</h1>
        <p className="lead">CSC 401 · Graduation Project Proposal</p>
        <p className="cover-meta">
          Supervised by <b>Dr. Asma Al Shammari</b><br />
          Computer Science Department · College of Science and Humanities in Jubail<br />
          Imam Abdulrahman Bin Faisal University · 13 December 2026
        </p>
      </div>
    </div>
  );
}
