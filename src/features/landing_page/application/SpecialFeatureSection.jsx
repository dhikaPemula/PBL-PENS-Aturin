import React, { useState, useEffect, useRef } from "react";
import * as motion from "motion/react-client";
import { Card } from "./CardAnimation.jsx";

function SpecialFeatureSection() {
  const [activeCard, setActiveCard] = useState(0);
  const [activeTab, setActiveTab] = useState("mobile");
  const sectionRefs = useRef([]);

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


  useEffect(() => {
    setActiveCard(0);
  }, [activeTab]);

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
      mockup: "/assets/landing_page/special_feature/web_mockup_recomendation.svg",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
    {
      subtitle: "Atur Tugas, Cukup Geser Saja",
      title: "Kanban Pintar",
      description: (
        <>
          Tampilan kanban Aturin bantu kamu lihat semua progres tugas dalam satu pandangan.{" "}
          <span style={{ color: "#FFAB20" }}>
            Drag & drop buat ubah status, tandai yang udah kelar,
          </span>{" "}
          dan jaga produktivitas tetap lancar tanpa stres.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/web_mockup_kanban.svg",
      hueA: "#FFAB20",
      hueB: "#FFB347",
    },
    {
      subtitle: "Tambah Tugas Sekejap Saja",
      title: "Ringkasan Produktivitas",
      description: (
        <>
          Nikmati tampilan ringkas yang{" "}
          <span style={{ color: "#5263F3" }}>
            nunjukin seberapa produktif kamu setiap hari.
          </span>{" "}
          Semua pencapaian tersusun rapi per kategori, lengkap dengan gambaran distribusi waktu tentang apa yang sudah lalui dan bagian mana yang masih bisa ditingkatkan. Biar kamu terus berkembang tanpa merasa bingung.
        </>
      ),
      mockup: "/assets/landing_page/special_feature/web_mockup_summary_productivity.svg==",
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
  ];

  // Get current features based on active tab
  const currentFeatures = activeTab === "mobile" ? mobileFeatures : webFeatures;

  // Debug logging
  console.log("Current activeTab:", activeTab);
  console.log("Current features length:", currentFeatures.length);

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
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 25,
              delay: 0.1,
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

        {/* Filter Tabs */}
        <div className="w-fit max-w-md sm:max-w-lg mx-auto mb-8 sm:mb-12 relative z-5">
          <div className="flex rounded-full  " style={{ backgroundColor: '#F1F5F9', borderColor: '#7C758A' }}>
            <button
              type="button"
              onClick={() => {
                setActiveTab("mobile");
                console.log("Mobile tab clicked - activeTab:", "mobile");
              }}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 focus:outline-none focus:ring-0 whitespace-nowrap ${activeTab === "mobile"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-50"
                }`}
              style={{
                color: activeTab === "mobile" ? "white" : "#7C758A",
                outline: "none",
                boxShadow: "none",
                border: "none"
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ outline: "none" }}
              >
                <path
                  d="M7 2C6.44772 2 6 2.44772 6 3V21C6 21.5523 6.44772 22 7 22H17C17.5523 22 18 21.5523 18 21V3C18 2.44772 17.5523 2 17 2H7ZM8 4H16V18H8V4ZM10 19.5C10 19.2239 10.2239 19 10.5 19H13.5C13.7761 19 14 19.2239 14 19.5C14 19.7761 13.7761 20 13.5 20H10.5C10.2239 20 10 19.7761 10 19.5Z"
                  fill={activeTab === "mobile" ? "white" : "#7C758A"}
                  stroke="none"
                />
              </svg>
              <span className="hidden sm:inline">Mobile App</span>
              <span className="sm:hidden">Mobile</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("web");
                console.log("Web tab clicked - activeTab:", "web");
              }}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 focus:outline-none focus:ring-0 whitespace-nowrap ${activeTab === "web"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-50"
                }`}
              style={{
                color: activeTab === "web" ? "white" : "#7C758A",
                outline: "none",
                boxShadow: "none",
                border: "none"
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ outline: "none" }}
              >
                <path
                  d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V16C20 17.1046 19.1046 18 18 18H14V19H16C16.5523 19 17 19.4477 17 20C17 20.5523 16.5523 21 16 21H8C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19H10V18H6C4.89543 18 4 17.1046 4 16V6ZM6 6V16H18V6H6Z"
                  fill={activeTab === "web" ? "white" : "#7C758A"}
                  stroke="none"
                />
              </svg>
              <span className="hidden sm:inline">Web App</span>
              <span className="sm:hidden">Web</span>
            </button>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Desktop Layout - Sticky Card */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12">
            {/* Left Side - Scrollable Text */}
            <motion.div
              key={activeTab}
              className="space-y-4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {currentFeatures.map((feature, index) => (
                <div
                  key={`${activeTab}-${index}`}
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
            </motion.div>

            {/* Right Side - Sticky Card */}
            <div className="relative">
              <div className="sticky top-20 h-screen flex items-center justify-center overflow-visible py-16">
                {/* Card with key prop to force re-render when activeCard or activeTab changes */}
                <motion.div
                  key={`${activeTab}-${activeCard}`}
                  style={{ marginTop: "-150px" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card
                    cardImage={currentFeatures[activeCard].mockup}
                    hueA={currentFeatures[activeCard].hueA}
                    hueB={currentFeatures[activeCard].hueB}
                    i={activeCard}
                    isWebApp={activeTab === "web"}
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Normal Scroll */}
          <motion.div
            key={activeTab}
            className="lg:hidden space-y-8 mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {currentFeatures.map((feature, index) => (
              <div key={`${activeTab}-mobile-${index}`} className="mb-12">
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
                      isWebApp={activeTab === "web"}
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
