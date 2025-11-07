import {
  MockupSummaryIphone,
  MockupSummaryMac,
  MockupSummaryMacStudio,
  MockupSummaryIphone2,
} from "../../../../public/assets/landing_page/mockup.jsx";
import TaskCard from "../../../../public/assets/landing_page/hero_section/taskCardBadge.png";
import Arsip from "../../../../public/assets/landing_page/hero_section/IconArsip.png";
import TaskComponent from "../../../../public/assets/landing_page/hero_section/taskComponent.png";
import TextType from "../lib/TextType.jsx";
import Mascot from "../../../../public/assets/landing_page/hero_section/mascot.png";
import Underline from "../../../../public/assets/landing_page/underline.svg";
import BackgroundImage from "../../../../public/assets/landing_page/hero_section/background.png";
import heroSectionMockup from "../../../../public/assets/landing_page/heroSectionMockup.png";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GplayIcon from "../../../../public/assets/landing_page/hero_section/googlePlay.svg";

function HeroSection() {
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
      window.open(
        "https://play.google.com/store/apps/details?id=com.AturinJaya.pdbl&pcampaignid=web_share",
        "_blank"
      );
    }, 100);
  };

  return (
    <section
      id="beranda"
      className="font-family-poppins relative text-center max-w-[1400px] mx-auto overflow-hidden pb-6 sm:pb-0"
    >
      <div
        className="border-2 border-gray-200 pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-0 rounded-2xl sm:rounded-3xl md:rounded-4xl relative mx-4 sm:mx-6 md:mx-0"
        style={{
          backgroundImage: `url(${BackgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {" "}
        {/* ==== TEXT CONTENT ==== */}
        <div className="relative z-10 px-4">
          <div className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl flex-col mb-6 sm:mb-8 text-center">
            <div className="flex items-end justify-center gap-2">
              <span className="text-blue-500">Waktumu</span>
              <img
                src={Mascot}
                alt="Mascot"
                className="hidden sm:block w-10 sm:w-12 md:w-16 lg:w-20 xl:w-24"
              />
              <span>Diaturin</span>
            </div>
            <div className="mt-2 relative inline-block">
              Hidupmu <span className="text-yellow-500 relative">
                Dibalikin
                <img
                  src={Underline}
                  alt="Underline"
                  className="absolute left-0 right-0 w-full"
                />
              </span>
            </div>
          </div>

          <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4 text-center">
            Aturin hadir sebagai teman setia untuk bantu kamu mengelola tugas,
            menata jadwal, dan menjaga ritme hidup tetap seimbang.
          </p>

          <div className="flex justify-center items-center mb-6">
            <button
              className={`bg-blue-700 border-blue-700 border-1 rounded-xl ${
                isClicked ? "pb-0 mt-1" : "pb-1 mt-0"
              }`}
              onClick={handleClick}
            >
              <div className="bg-white rounded-xl px-6 py-3 text-black font-semibold flex items-center justify-center">
                <img src={GplayIcon} className="inline w-5 sm:w-6 mr-2" />
                <span className="text-sm sm:text-base">Google Play</span>
              </div>
            </button>
          </div>
        </div>
        {/* ==== MOCKUP ICONS - Hidden on mobile, visible on desktop ==== */}
        <div className="hidden sm:block relative w-full overflow-hidden left-6" style={{ maxHeight: '200px' }}>
          <div className="relative w-fit">
            {/* Arsip sebagai background */}
            <img
              className="w-[200px] sm:w-[300px] mx-auto"
              src={Arsip}
              alt="Arsip"
            />

            {/* TaskCard di atas Arsip */}
            <img
              className="absolute top-7 left-8 transform w-[250px] sm:w-[300px] transition-all duration-300 hover:scale-110 hover:z-20 hover:-translate-y-2 cursor-pointer"
              src={TaskCard}
              alt="Task Card"
            />

            <img
              className="absolute top-25 left-9 transform w-[250px] sm:w-[300px] transition-all duration-300 hover:scale-110 hover:z-20 hover:-translate-y-2 cursor-pointer"
              src={TaskCard}
              alt="Task Card"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
