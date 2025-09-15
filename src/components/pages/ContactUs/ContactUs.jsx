import React from "react";
import "./ContactUs.css";

export default function ContactUs() {
  return (
    <div className="container">
      <div className="contact-us-container"></div>
      <h1>Contact Us</h1>
      <p>We would love to support and answer your queries</p>
      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message:</label>
          <textarea name="message" id="message" rows="5" required></textarea>
        </div>
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}
