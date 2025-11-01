import {
  MockupSummaryIphone,
  MockupSummaryMac,
  MockupSummaryMacStudio,
  MockupSummaryIphone2,
} from "../../../../public/assets/landing_page/mockup.jsx";

import TextType from "../lib/TextType.jsx";

import heroSectionMockup from "../../../../public/assets/landing_page/heroSectionMockup.png";

import { GplayIcon } from "../../../../public/assets/landing_page/icon.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
      navigate("/auth/login");
    }, 100);
  };

  const handleGoogleClick = () => {
    window.open(
      "https://play.google.com/store/apps/details?id=com.AturinJaya.pdbl&pcampaignid=web_share",
      "_blank"
    );
  };

  return (
    <section
      id="beranda"
      className="font-family-poppins relative pb-12 px-6 text-center max-w-[1400px] mx-auto overflow-hidden"
    >
      <div className="border border-radius-2xl">
        {/* ==== TEXT CONTENT ==== */}

        <div className="relative z-10">
          <TextType
            text={["Waktumu Diaturin Hidupmu Dibalikin"]}
            typingSpeed={100}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="_"
            loop={true}
          />

          <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
            Aturin hadir sebagai teman setia untuk bantu kamu mengelola tugas,
            menata jadwal, dan menjaga ritme hidup tetap seimbang.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              className={`bg-blue-700 border border-blue-700 rounded-xl ${
                isClicked ? "pb-0 mt-1" : "pb-1 mt-0"
              }`}
              onClick={handleClick}
            >
              <div className="bg-blue-500 text-white rounded-xl px-6 py-2 hover:bg-blue-500">
                Masuk
              </div>
            </button>

            <button onClick={handleGoogleClick}>
              <img src={GplayIcon} alt="Google Play" />
            </button>
          </div>
        </div>

        {/* ==== MOCKUP ICONS ==== */}
        <div className="relative flex justify-center items-center mt-6">
          <img
            src={heroSectionMockup}
            alt="Hero Section Mockup"
            className="w-96 md:w-96 lg:w-[700px] object-contain"
          />
          {/* <img
          src={MockupSummaryMac}
          className="absolute w-[420px] -translate-x-[150px] translate-y-[150px] z-[1]"
        />
        <img
          src={MockupSummaryMacStudio}
          className="absolute w-[460px] right-60 translate-y-[90px] z-[0]"
        />
        <img
          src={MockupSummaryIphone}
          className="absolute w-[150px] translate-x-[200px] translate-y-[180px] z-[2]"
        />
        <img
          src={MockupSummaryIphone2}
          className="absolute w-[150px] translate-x-[260px] translate-y-[200px] z-[3]"
        /> */}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
