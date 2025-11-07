import Box from "../../../../public/assets/landing_page/feature_section/box.svg";
import Mockup from "../../../../public/assets/landing_page/feature_section/mockup.png";
import Underline from "../../../../public/assets/landing_page/underline.svg";
import StarIcon from "../../../../public/assets/landing_page/feature_section/Star.png";
import Lantern from "../../../../public/assets/landing_page/feature_section/Lantern.png";

function FeatureSection() {
  return (
    <section
      id="tentang"
      className="font-family-poppins bg-white px-4 sm:px-6 py-4 sm:py-8 md:py-10 text-center"
    >
      {/* ==== HEADING ==== */}
      <div className="mb-8 sm:mb-10">
        <div className="relative inline-block mb-4 sm:mb-6">
          <img
            src={Box}
            alt="Box"
            className="absolute inset-0 w-full h-full object-contain"
          />
          <div className="relative z-5 text-base sm:text-xl md:text-2xl font-semibold text-black px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4">
            Telat ?, Maaf Gak Dulu.
          </div>
        </div>
        <div className="w-full flex flex-col items-center justify-center mb-6 sm:mb-8">
          <div className="relative inline-block">
            {/* Star Icon di kanan - lebih dekat */}
            <img
              src={StarIcon}
              alt="Star Icon"
              className="absolute -right-10 sm:-right-12 md:-right-14 lg:-right-16 top-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain"
            />

            {/* Lantern di kiri - lebih dekat */}
            <img
              src={Lantern}
              alt="Lantern"
              className="absolute -left-10 sm:-left-12 md:-left-14 lg:-left-16 top-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain"
            />
            
            <div>
              <h1 className="pr-8 sm:pr-12 md:pr-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="text-blue-500">Solusi</span> Cerdas
              </h1>
              <h1 className="pl-8 sm:pl-12 md:pl-20 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold relative inline-block">
                Atur{" "}
                <span className="text-yellow-500 relative">
                  Harian mu
                  <img
                    src={Underline}
                    alt="Underline"
                    className="absolute left-0 right-0 w-full"
                  />
                </span>
              </h1>
            </div>
          </div>
        </div>

        <img
          src={Mockup}
          alt="Feature Mockup"
          className="mx-auto px-4 sm:px-6 md:px-8 w-full sm:w-4/5 md:w-3/4 max-w-4xl"
        />
        <p className="text-sm sm:text-base px-4">
          <span className="text-blue-500">Aturin</span> Scheduler App yang hadir
          sebagai asisten setia yang bantu kamu mengelola tugas, menata jadwal,{" "}
          <span className="hidden sm:inline">
            <br />
          </span>
          dan produktivitas kamu.
        </p>
      </div>
    </section>
  );
}

export default FeatureSection;
