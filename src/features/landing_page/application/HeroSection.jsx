import { MockupSummaryIphone } from "../lib/mockup.jsx";
import TextType from "../lib/TextType.jsx";
import * as motion from "motion/react-client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
        className="border-2 border-gray-200 pt-8 sm:pt-10 md:pt-16 lg:pt-28 pb-6 sm:pb-8 md:pb-10 lg:pb-0 rounded-2xl sm:rounded-3xl md:rounded-4xl relative mx-4 sm:mx-6 md:mx-0 overflow-hidden"
        style={{
          backgroundImage: `url(/assets/landing_page/hero_section/background.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {" "}
        {/* ==== TEXT CONTENT ==== */}
        <div className="relative z-10 px-4">
          {/* Background Kanban
          <img
            className="hidden sm:block absolute -top-8 -right-10 w-[170px] sm:w-[210px] md:w-[250px] transition-all duration-300 hover:scale-105 cursor-pointer z-5"
            src="/assets/landing_page/hero_section/Ic_background_kanban.png"
            alt="Background Kanban"
            style={{
              animation: 'float3 5s ease-in-out infinite 2s'
            }}
          />
          
          {/* Board Kanban - On top of background */}
          {/* <img
            className="hidden sm:block absolute top-2 -right-4 w-[120px] sm:w-[140px] md:w-[160px] transition-all duration-300 hover:scale-105 cursor-pointer z-20 transform rotate-12"
            src="/assets/landing_page/hero_section/ic_board_kanban.png"
            alt="Board Kanban"
            style={{
              animation: 'float4 4s ease-in-out infinite 1.5s'
            }}
          /> */}
          
          <div className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl flex-col mb-4 sm:mb-6 md:mb-6 lg:mb-8 text-center">
            <div className="flex items-end justify-center gap-2 relative overflow-visible py-2 sm:py-3 md:py-3 lg:py-4">
              {/* Mobile version - simple fade in */}
              <motion.span 
                className="text-blue-500 sm:hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                Waktumu
              </motion.span>
              
              {/* Desktop version - with movement animation */}
              <motion.span 
                className="text-blue-500 hidden sm:inline"
                initial={{ x: 0 }}
                animate={{ x: [0, -80, 0] }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.6, 1],
                  ease: "easeInOut"
                }}
              >
                Waktumu
              </motion.span>
              
              <motion.img
                src="/assets/landing_page/hero_section/mascot.png"
                alt="Mascot"
                className="hidden sm:block w-8 sm:w-10 md:w-12 lg:w-16 xl:w-20"
                initial={{ scale: 0, y: 0 }}
                animate={{ 
                  scale: [0, 0, 1.15, 1],
                  y: [0, 0, 8, 0]
                }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.4, 0.7, 1],
                  ease: "easeOut"
                }}
              />
              
              {/* Mobile version - simple fade in */}
              <motion.span
                className="sm:hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                Diaturin
              </motion.span>
              
              {/* Desktop version - with movement animation */}
              <motion.span
                className="hidden sm:inline"
                initial={{ x: 0 }}
                animate={{ x: [0, 80, 0] }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.6, 1],
                  ease: "easeInOut"
                }}
              >
                Diaturin
              </motion.span>
            </div>
            <motion.div 
              className="mt-2 relative inline-block"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              Hidupmu <span className="text-yellow-500 relative">
                Dibalikin
                <motion.img
                  src="/assets/landing_page/underline.svg"
                  alt="Underline"
                  className="absolute left-0 right-0 w-full"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 2.2,
                    ease: "easeInOut" 
                  }}
                />
              </span>
            </motion.div>
          </div>

          <p className="text-gray-600 text-sm sm:text-base md:text-base lg:text-lg mb-4 sm:mb-6 md:mb-6 lg:mb-8 max-w-xl md:max-w-2xl mx-auto px-4 text-center">
            Aturin hadir sebagai teman setia untuk bantu kamu mengelola tugas,
            menata jadwal, dan menjaga ritme hidup tetap seimbang.
          </p>

          <div className="flex justify-center items-center relative z-20 pointer-events-none mb-6 md:mb-8 lg:mb-20">
            <button
              className={`bg-blue-700 border-blue-700 border-1 rounded-xl pointer-events-auto cursor-pointer ${
                isClicked ? "pb-0 mt-1" : "pb-1 mt-0"
              }`}
              onClick={handleClick}
            >
              <div className="bg-white rounded-xl px-5 py-2.5 md:px-6 md:py-3 text-black font-semibold flex items-center justify-center">
                <img src="/assets/landing_page/hero_section/googlePlay.svg" className="inline w-4 sm:w-5 md:w-5 lg:w-6 mr-2" alt="Google Play" />
                <span className="text-sm md:text-base">Google Play</span>
              </div>
            </button>
          </div>
        </div>
        {/* ==== MOCKUP ICONS - Hidden on mobile, visible on desktop ==== */}
        <div className="hidden sm:block absolute bottom-0 left-0 w-full h-32 sm:h-40 md:h-44 lg:h-56 overflow-visible pointer-events-none z-30">
          <div className="absolute bottom-0 left-4 sm:left-6 w-fit pointer-events-none">
            {/* Arsip sebagai background */}
            <img
              className="w-[160px] sm:w-[200px] md:w-[220px] lg:w-[300px] relative top-6 sm:top-8 md:top-9 lg:top-12 animate-pulse pointer-events-none"
              src="/assets/landing_page/hero_section/ArsipIcon.png"
              alt="Arsip"
            />

            {/* TaskCard di atas Arsip - positioned from bottom */}
            <img
              className="absolute bottom-12 sm:bottom-20 md:bottom-14 lg:bottom-20 left-6 sm:left-8 transform w-[200px] sm:w-[250px] md:w-[260px] lg:w-[300px] transition-all duration-300 hover:scale-110 hover:-translate-y-2 cursor-pointer pointer-events-auto"
              src="/assets/landing_page/hero_section/TaskCardBadge.png"
              alt="Task Card"
              loading="eager"
              style={{
                animation: 'float1 3s ease-in-out infinite',
                imageRendering: 'crisp-edges',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0)',
                willChange: 'transform'
              }}
            />

            <img
              className="absolute bottom-0 sm:bottom-1 left-7 sm:left-9 transform w-[200px] sm:w-[250px] md:w-[260px] lg:w-[300px] transition-all duration-300 hover:scale-110 hover:-translate-y-2 cursor-pointer pointer-events-auto"
              src="/assets/landing_page/hero_section/TaskCardBadge2.png"
              alt="Task Card"
              loading="eager"
              style={{
                animation: 'float2 4s ease-in-out infinite 1s',
                imageRendering: 'crisp-edges',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0)',
                willChange: 'transform'
              }}
            />
          </div>
        </div>

        {/* Custom CSS for floating animation */}
        <style jsx>{`
          @keyframes float1 {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes float2 {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-12px);
            }
          }

          @keyframes float3 {
            0%, 100% {
              transform: translateY(0px) rotate(12deg);
            }
            50% {
              transform: translateY(-10px) rotate(12deg);
            }
          }

          @keyframes float4 {
            0%, 100% {
              transform: translateY(0px) rotate(12deg);
            }
            50% {
              transform: translateY(-8px) rotate(12deg);
            }
          }
        `}</style>
      </div>
    </section>
  );
}

export default HeroSection;
