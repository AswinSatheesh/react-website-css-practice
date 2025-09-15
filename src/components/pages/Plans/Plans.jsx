import React from "react";
import "./Plans.css";

export default function Plans() {
  const pricingData = [
    {
      title: "Regular Memeber",
      price: "$0",
      duration: "/month",
      color: "#fff",
      features: [
        "Unlimited Access to the Courses ",
        "Customer Support",
        "Personal Support",
      ],
    },
    {
      title: "Regular Memeber",
      price: "$0",
      duration: "/month",
      color: "#6f55f2",
      features: [
        "Unlimited Access to the Courses ",
        "Customer Support",
        "Personal Support",
      ],
    },
    {
      title: "Regular Memeber",
      price: "$0",
      duration: "/month",
      color: "#fff",
      features: [
        "Unlimited Access to the Courses ",
        "Customer Support",
        "Personal Support",
      ],
    },
  ];
  return (
    <div className="container">
      <div className="pricing_top">
        <h2 className="section_title">Premium Pricing Plan</h2>
        <p>Affordable Rate we provide quality services!!</p>
      </div>
      <div className="pricing_wrapper">
        {pricingData.map((pricingItem, index) => (
          <div className="pricing_item" key={index}>
            <div
              className="pricing_card-top"
              style={{ background: pricingItem.color }}
            >
              <h2 className="section_title">{pricingItem.title}</h2>
              <h2 className="pricing_section_title">
                {pricingItem.price} <span>{pricingItem.duration}</span>
              </h2>
            </div>
            <div className="services">
              <ul>
                {pricingItem.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button className="register-btn">Join</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
