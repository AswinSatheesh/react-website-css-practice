import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../components/pages/Home/Home";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Plans from "../components/pages/Plans/Plans";
import Courses from "../components/pages/Courses/Courses";
import AboutUs from "../components/pages/AboutUs/AboutUs";
import ContactUs from "../components/pages/ContactUs/ContactUs";
import SupportUs from "../components/pages/SupportUs/SupportUs";

export default function LayoutRoutes() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Plans />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/support" element={<SupportUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}
