// Presenter: Remas Alqahtani
// Logos from Figure 2.7 of the report; services from Table 3.4 (Comparison of AeroWise with existing travel applications).
// WeBook is not in the report, so it is shown as a text wordmark.
import React from "react";
import { Icon, SlideTitle } from "../../components/ui.jsx";
import wego from "../../assets/logos/wego.png";
import booking from "../../assets/logos/booking.png";
import careem from "../../assets/logos/careem.png";
import uber from "../../assets/logos/uber.png";

const APPS = [
  { n: "Wego", logo: wego, tag: "Flights", offers: "Flight search and booking, plus accommodation.", limit: "No delay prediction and no ground transport." },
  { n: "WeBook", word: "webook", tag: "Bookings", offers: "Booking platform for events and experiences.", limit: "Not linked to flights or flight delays." },
  { n: "Booking.com", logo: booking, tag: "Hotels", offers: "Accommodation, flights and airport taxis.", limit: "Does not predict delays or react to them." },
  { n: "Careem", logo: careem, tag: "Rides", offers: "Ride-hailing (ground transport).", limit: "Ground transport only; no flights or hotels." },
  { n: "Uber", logo: uber, tag: "Rides", offers: "Ride-hailing (ground transport).", limit: "Ground transport only; no flights or hotels." },
];

export default function ExistingApps() {
  return (
    <>
      <SlideTitle kicker="Chapter 2 | Existing applications" lead="Travel services that passengers already use when a flight is delayed.">Existing Applications &amp; Their Limitations</SlideTitle>
      <div className="apps">
        {APPS.map((a, i) => (
          <div key={a.n} className="app-card" style={{ animationDelay: i * 0.07 + "s" }}>
            <div className="app-logo">
              {a.logo ? <img src={a.logo} alt={a.n + " logo"} /> : <span className="app-word">{a.word}</span>}
            </div>
            <div className="app-name"><b>{a.n}</b><span>{a.tag}</span></div>
            <p className="app-offers">{a.offers}</p>
            <div className="app-limit"><Icon name="x" size={16} stroke={2.6} /><span>{a.limit}</span></div>
          </div>
        ))}
      </div>
      <div className="apps-note">
        <span><Icon name="layers" size={24} /></span>
        <p>Services are <b>distributed across different applications</b>. No single application brings flights, hotels and transportation together, and none of them predicts flight delays.</p>
      </div>
    </>
  );
}
