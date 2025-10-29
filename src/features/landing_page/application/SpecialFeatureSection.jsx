import React, { useState, useEffect, useRef } from "react";
import * as motion from "motion/react-client";
import Divider from "../../../../public/assets/landing_page/divider.svg";
import { Card } from "./CardAnimation.jsx";
import mockupCard1 from "../../../../public/assets/landing_page/special_feature/mockupCard1.png";
import mockupCard2 from "../../../../public/assets/landing_page/special_feature/mockupCard2.png";
import mockupCard3 from "../../../../public/assets/landing_page/special_feature/mockupCard3.png";
import mockupCard4 from "../../../../public/assets/landing_page/special_feature/mockupCard4.png";

function SpecialFeatureSection() {
  const [activeCard, setActiveCard] = useState(0);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        
        const rect = section.getBoundingClientRect();
        const sectionMiddle = rect.top + rect.height / 2;
        
        // Section is active when it's in the middle of viewport
        if (sectionMiddle < (windowHeight * 3/4) && sectionMiddle > windowHeight / 4) {
          setActiveCard(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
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
      mockup: mockupCard1,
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
      mockup: mockupCard2,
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
      mockup: mockupCard3,
      hueA: "#5263F3",
      hueB: "#7F94FA",
    },
    {
      subtitle: "Cepat Akses Tanpa Ribet",
      title: "Pengingat Cerdas",
      description: (
        <>
          Widget ini bikin kamu tetap terhubung dengan hal-hal yang paling
          penting. Cek aktivitas dan tugas langsung dari layar utama. Semuanya{" "}
          <span style={{ color: "#FFAB20" }}>
            cepat, ringkas, dan selalu siap kapan pun dibutuhkan.
          </span>
        </>
      ),
      mockup: mockupCard4,
      hueA: "#FFAB20",
      hueB: "#FFB347",
    },
  ];

  return (
    <>
      <section id="fitur" className="font-family-poppins py-16">
        <img src={Divider} alt="divider" className="w-full" />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

          {/* Desktop Layout - Sticky Card */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12">
            {/* Left Side - Scrollable Text */}
            <div className="space-y-4">
              {features.map((feature, index) => (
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
                <div key={activeCard} style={{ marginTop: '-150px' }}>
                  <Card
                    cardImage={features[activeCard].mockup}
                    hueA={features[activeCard].hueA}
                    hueB={features[activeCard].hueB}
                    i={activeCard}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Normal Scroll */}
          <div className="lg:hidden space-y-8 mt-8">
            {features.map((feature, index) => (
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
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default SpecialFeatureSection;
