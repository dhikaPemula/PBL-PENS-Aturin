import { useState } from "react";
import { ChevronDown } from "lucide-react";
import * as motion from "motion/react-client";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Apa sih Aturin itu?",
      answer:
        "Aturin adalah Scheduler App yang membantu kamu mengatur tugas dan aktivitas harian dengan mudah. Tujuannya agar kamu bisa lebih teratur, fokus, dan menjaga keseimbangan hidup tanpa stres berlebihan.",
    },
    {
      question: "Apakah data saya aman di Aturin?",
      answer:
        "Tenang, semua data kamu disimpan dengan aman dan hanya bisa diakses oleh kamu sendiri. Privasi dan keamanan jadi prioritas utama di Aturin.",
    },
    {
      question: "Bisa dipakai di mana aja?",
      answer:
        "Ya, Aturin bisa digunakan di perangkat mobile (Android) melalui Google Play, dan juga dapat diakses lewat versi web untuk pengalaman yang lebih fleksibel di laptop atau komputer.",
    },
    {
      question: "Gimana cara Aturin ngasih rekomendasi?",
      answer:
        "Aturin menggunakan sistem Rekomendasi Pintar yang menganalisis aktivitas dan kebiasaanmu, lalu memberikan saran aktivitas yang paling relevan dan bermanfaat agar waktu kamu digunakan secara optimal.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="bg-white py-6 sm:py-8 md:py-10 px-4 sm:px-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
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
              Ada Pertanyaan?
            </div>
          </motion.div>

          <div className="w-full flex flex-col items-center justify-center mb-6 sm:mb-8 relative">
            <h1 className="pr-8 sm:pr-12 md:pr-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="text-blue-500">Pertanyaan</span> yang
            </h1>
            <h1 className="pl-8 sm:pl-12 md:pl-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold relative inline-block">
              <img
                src="/assets/landing_page/fqa_section/Arrow.png"
                alt="Arrow"
                className="absolute -left-16 sm:-left-20 md:-left-24 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain -rotate-90"
              />
              Sering{" "}
              <span className="text-yellow-500 relative">
                Ditanya
                <img
                  src="/assets/landing_page/underline.svg"
                  alt="Underline"
                  className="absolute left-0 right-0 w-full"
                />
              </span>
            </h1>
          </div>

          {/* Arrow */}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300"
              whileHover={{ 
                scale: 1.02,
                y: -5,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left"
              >
                <span className="text-base sm:text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-gray-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm sm:text-base text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
