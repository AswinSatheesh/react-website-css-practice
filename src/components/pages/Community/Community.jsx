import React from "react";
import tc from "../../../assets/img/tc.png";
import "./Community.css";

function Community() {
  const handleClick = () => {
    window.open("https://chat.whatsapp.com/H1qQxZ2iv5y0x5XE4dOg0b", "_blank");
  };
  return (
    <div className="container">
      <div className="start-wrapper">
        <div className="start-img">
          <img src={tc} alt="" />
        </div>
        <div className="start-content">
          <h2>Join Our Free Tech Community </h2>
          <p>This is completly Free and going to become a Game Changer</p>
          <button className="register-btn" onClick={handleClick}>
            Join Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Community;
