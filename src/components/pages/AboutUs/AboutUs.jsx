import React from "react";
import "./AboutUs.css";
import miya from "../../../assets/img/miya.jpg";

export default function AboutUs() {
  return (
    <div className="container">
      <div className="about-us-container"></div>
      <div className="team-members">
        <h2>Our Team</h2>
        <div className="member-card">
          <img className="member-image" src={miya} alt="Aswin Satheesh" />
          <h3 className="member-name">Aswin Satheesh</h3>
          <p className="member-role">Founder</p>
        </div>
      </div>
      <div className="about-us-description">
        <h1 className="about-us-heading">About Us</h1>
        <p>Passion Meet Talent</p>
      </div>
    </div>
  );
}
