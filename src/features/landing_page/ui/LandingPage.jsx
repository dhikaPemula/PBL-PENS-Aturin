import { useState } from "react";
import React from "react";
import "../App.css";
import UpperSection from "../application/UpperSection.jsx";
import FeatureSection from "../application/FeatureSection.jsx";
import SpecialFeatureSection from "../application/SpecialFeatureSection.jsx";
import FAQSection from "../application/FaqSection.jsx";
import TestimonialSection from "../application/TestimonialSection.jsx";
import QuotesSection from "../application/QuotesSection.jsx";
import Footer from "../application/Footer.jsx";

function LandingPage() {
  return (
    <div className="bg-white">
      {/* Content */}
      <div className="relative z-10">
        <UpperSection />
        <FeatureSection />
        <SpecialFeatureSection />
        <QuotesSection />
        <FAQSection />
        <TestimonialSection />
        <Footer />
      </div>
    </div>
  );
}

export default LandingPage;
