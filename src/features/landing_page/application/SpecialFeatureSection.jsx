import React, { useState, useEffect, useRef } from "react";
import * as motion from "motion/react-client";
import { Card } from "./CardAnimation.jsx";

function SpecialFeatureSection() {
  const [activeCard, setActiveCard] = useState(0);
  const sectionRefs = useRef([]);
  const [activeTab, setActiveTab] = useState("mobile");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTabClick = (tab) => {
    if (isTransitioning || tab === activeTab) return;
    
    setIsTransitioning(true);
    setActiveTab(tab);
    setActiveCard(0);
    
    // Reset transitioning state after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      sectionRefs.current.forEach((section, index) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const sectionMiddle = rect.top + rect.height / 2;

        // Section is active when it's in the middle of viewport
        if (
          sectionMiddle < (windowHeight * 3) / 4 &&
          sectionMiddle > windowHeight / 4
        ) {
          setActiveCard(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile App Features
  const mobileFeatures = [
    {
      subtitle: "Saran Tepat, Tanpa Mikir",
      title: "Rekomendasi Pintar",
      description: (
        <>
          Dapatkan rekomendasi aktivitas yang benar-benar relevan buat kamu.{" "}
          <span style={{ color: "#5263F3" }}>
            Fitur ini bantu kamu ngasih saran apa yang penting buat dilakuin
          </span>{" "}
          — biar produktivitas tetap maksimal dan waktu nggak terbuang sia-sia.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupCard1.png",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
    {
      subtitle: "Lihat Produktivitas, Raih Lebih",
      title: "Ringkasan Produktivitas",
      description: (
        <>
          Nikmati tampilan ringkas yang{" "}
          <span style={{ color: "#FFAB20" }}>
            nunjukin seberapa produktif kamu setiap hari.
          </span>{" "}
          Semua pencapaian tersusun rapi per kategori, lengkap dengan gambaran
          distribusi waktu tentang apa yang sudah lalui dan bagian mana yang
          masih bisa ditingkatkan. Biar kamu terus berkembang tanpa merasa
          bingung.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupCard2.png",
      hueA: "#FFAB20",
      hueB: "#FFB347",
    },
    {
      subtitle: "Tambah Tugas Sekejap Saja",
      title: "Pengingat Cerdas",
      description: (
        <>
          <span style={{ color: "#5263F3" }}>
            Atur pengingat agar kamu selalu tepat waktu.
          </span>{" "}
          Notifikasi muncul di saat yang pas, memastikan nggak ada tugas dan
          aktivitas yang terlewat — bikin rutinitas jadi lebih tertata dan
          tenang.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupCard3.png",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
    {
      subtitle: "Cepat Akses Tanpa Ribet",
      title: "Widget Pintar",
      description: (
        <>
          Widget ini bikin kamu tetap terhubung dengan hal-hal yang paling
          penting. Cek aktivitas dan tugas langsung dari layar utama. Semuanya{" "}
          <span style={{ color: "#FFAB20" }}>
            cepat, ringkas, dan selalu siap kapan pun dibutuhkan.
          </span>
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupCard4.png",
      hueA: "#FFAB20",
      hueB: "#FFB347",
    },
  ];

  // Web App Features (Different content for web with mockupCard5, 6, 7)
  const webFeatures = [
    {
      subtitle: "Saran Tepat, Tanpa Mikir",
      title: "Rekomendasi Pintar",
      description: (
        <>
          Dapatkan rekomendasi aktivitas yang benar-benar relevan buat kamu.{" "}
          <span style={{ color: "#5263F3" }}>
            Fitur ini bantu kamu ngasih saran apa yang penting buat dilakuin
          </span>{" "}
          — biar produktivitas tetap maksimal dan waktu nggak terbuang sia-sia.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupRekomendasi.png",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
    {
      subtitle: "Atur Tugas, Cukup Geser Saja",
      title: "Kanban Pintar",
      description: (
        <>
          Tampilan kanban Aturin bantu kamu lihat semua progres tugas dalam satu
          pandangan{" "}
          <span style={{ color: "#FFAB20" }}>
            Drag & drop buat ubah status, tandai yang udah kelar,
          </span>{" "}
          dan jaga produktivitas tetap lancar tanpa stres.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupKanbanBoard.webp",
      hueA: "#FFAB20",
      hueB: "#FFB347",
    },
    {
      subtitle: "Tambah Tugas Sekejap Saja",
      title: "Ringkasan Produktivitas",
      description: (
        <>
          Nikmati tampilan ringkas yang
          <span style={{ color: "#5263F3" }}>
            Nunjukin seberapa produktif kamu setiap hari
          </span>{" "}
          Semua pencapaian tersusun rapi per kategori, lengkap dengan gambaran
          distribusi waktu tentang apa yang sudah lalui dan bagian mana yang
          masih bisa ditingkatkan. Biar kamu terus berkembang tanpa merasa
          bingung.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/mockupRingkasanProduktivitas.png",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
  ];

  // Get current features based on active tab
  const currentFeatures = activeTab === "mobile" ? mobileFeatures : webFeatures;

  return (
    <>
      <section
        id="fitur"
        className="font-family-poppins py-8 sm:py-10 md:py-12 relative"
        style={{
          background:
            "linear-gradient(to bottom, white 0%, #DFEAFF, white 100%)",
        }}
      >
        <div className="w-full flex flex-col items-center justify-center mb-3">
          <motion.div
            className="relative inline-block mb-4 sm:mb-6"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.1
            }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/landing_page/feature_section/box.svg"
              alt="Box"
              className="absolute inset-0 w-full h-full object-contain"
            />
            <div className="relative z-5 text-base sm:text-xl md:text-2xl font-semibold text-black px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4">
              Nih, Fitur Untukmu !
            </div>
          </motion.div>
        </div>
        <div className="w-full flex flex-col items-center justify-center mb-6 sm:mb-8">
          <div className="relative max-w-4xl mx-auto">
            <motion.img
              src="/assets/landing_page/special_feature/RightArrow.webp"
              alt="Right Arrow"
              className="absolute -right-18 sm:-right-16 md:-right-36 top-1/2 -translate-y-1/2 w-20 h-20 sm:w-22 sm:h-22 md:w-36 md:h-36 object-contain -rotate-90"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <motion.img
              src="/assets/landing_page/special_feature/LeftArrow.webp"
              alt="Left Arrow"
              className="absolute -left-18 sm:-left-16 md:-left-36 top-1/2 -translate-y-1/2 w-20 h-20 sm:w-22 sm:h-22 md:w-36 md:h-36 object-contain -rotate-90"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <h1 className="pr-8 sm:pr-12 md:pr-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
              <span className="text-blue-500">Buat</span> Kamu
            </h1>
            <h1 className="pl-8 sm:pl-12 md:pl-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
              Agar{" "}
              <span className="text-yellow-500 relative inline-block">
                Teratur
                <img
                  src="/assets/landing_page/underline.svg"
                  alt="Underline"
                  className="absolute left-0 right-0 w-full"
                />
              </span>
            </h1>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Tab Navigation - Lower z-index than header */}
          <div
            className="flex flex-col items-center justify-center mb-12 relative"
            style={{ zIndex: 1 }}
          >
            <div
              className="flex flex-row bg-gray-100 p-1 rounded-3xl relative"
              style={{ zIndex: 1, pointerEvents: "auto" }}
            >
              <button
                onClick={() => handleTabClick("mobile")}
                style={{ pointerEvents: "auto", zIndex: 1 }}
                className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 cursor-pointer relative ${
                  activeTab === "mobile"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <img 
                  src="/assets/landing_page/special_feature/MobileIcon.svg" 
                  alt="Mobile Icon" 
                  className={`inline-block mr-2 w-5 h-5 transition-all duration-300 ${
                    activeTab === "mobile" 
                      ? "brightness-0 invert" 
                      : "brightness-0 opacity-40"
                  }`} 
                /> 
                Mobile
              </button>
              <button
                onClick={() => handleTabClick("webapp")}
                style={{ pointerEvents: "auto", zIndex: 1 }}
                className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 cursor-pointer relative ${
                  activeTab === "webapp"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <img 
                  src="/assets/landing_page/special_feature/WebAppIcon.svg" 
                  alt="Web App Icon" 
                  className={`inline-block mr-2 w-5 h-5 transition-all duration-300 ${
                    activeTab === "webapp" 
                      ? "brightness-0 invert" 
                      : "brightness-0 opacity-40"
                  }`} 
                /> 
                Web App
              </button>
            </div>
          </div>

          {/* Desktop Layout - Sticky Card */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:grid lg:grid-cols-2 lg:gap-12"
          >
            {/* Left Side - Scrollable Text */}
            <div className="space-y-4">
              {currentFeatures.map((feature, index) => (
                <div
                  key={index}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  className="min-h-screen flex flex-col justify-center py-4"
                >
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                  >
                    <p className="text-sm text-black mb-3 font-medium">
                      {feature.subtitle}
                    </p>
                    <h3
                      className="text-3xl md:text-4xl font-bold mb-6"
                      style={{ color: feature.hueA }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Right Side - Sticky Card */}
            <div className="relative">
              <div className="sticky top-20 h-screen flex items-center justify-center overflow-visible py-16">
                {/* Card with key prop to force re-render when activeCard changes */}
                <div
                  key={`${activeTab}-${activeCard}`}
                  style={{ marginTop: "-150px" }}
                >
                  <Card
                    cardImage={currentFeatures[activeCard].mockup}
                    hueA={currentFeatures[activeCard].hueA}
                    hueB={currentFeatures[activeCard].hueB}
                    i={activeCard}
                    isWebApp={activeTab === "webapp"}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile Layout - Normal Scroll */}
          <motion.div
            key={`mobile-${activeTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:hidden space-y-8 mt-8"
          >
            {currentFeatures.map((feature, index) => (
              <div key={index} className="mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="text-sm text-black mb-3 font-medium">
                    {feature.subtitle}
                  </p>
                  <h3
                    className="text-3xl font-bold mb-4"
                    style={{ color: feature.hueA }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Mobile Card - With overflow hidden wrapper */}
                  <div className="overflow-hidden">
                    <Card
                      cardImage={feature.mockup}
                      hueA={feature.hueA}
                      hueB={feature.hueB}
                      i={index}
                      isMobile={true}
                      isWebApp={activeTab === "webapp"}
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default SpecialFeatureSection;
