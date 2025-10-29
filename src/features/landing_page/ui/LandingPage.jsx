import { useState } from "react";
import React from "react";
import "../App.css";
import UpperSection from "../application/UpperSection.jsx";
import FeatureSection from "../application/FeatureSection.jsx";
import SpecialFeatureSection from "../application/SpecialFeatureSection.jsx";
import TestimonialSection from "../application/TestimonialSection.jsx";
import Footer from "../application/Footer.jsx";

function LandingPage() {
  return (
    <div className="inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
      {/* Content */}
      <div className="relative z-10">
        <UpperSection />
        <FeatureSection />
        <SpecialFeatureSection />
        <TestimonialSection />
        <Footer />
      </div>
    </div>
  );
}

export default LandingPage;
