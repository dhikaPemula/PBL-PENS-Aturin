import {
  Icon1,
  Icon2,
  Icon3,
  Icon4,
} from "../../../../public/assets/landing_page/icon.jsx";
import AnimatedContent from "../lib/AnimatedContent.jsx";
import {
  IconPengguna,
  IconProduktivitas,
  IconRating,
  IconKeamanan,
} from "../../../../public/assets/landing_page/iconFeature.jsx";

function FeatureSection() {
  return (
    <section
      id="tentang"
      className="font-family-poppins bg-white px-6 text-center"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* ==== HEADING ==== */}
        <div className="mb-10">
          <h2 className="text-xl md:text-2xl font-normal text-blue-600 mb-3">
            Bangun Rutinitas yang Lebih Terarah
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-5">
            Atur Waktu, Nikmati Harimu.
          </h3>
          <p className="text-gray-600 text-base md:text-lg max-w-4.9xl mx-auto leading-relaxed">
            Sering ngerasa sibuk tapi hasilnya belum sebanding? Aplikasi ini
            bantu kamu ngatur jadwal, mencatat aktivitas dan tugas, serta kasih
            rekomendasi harian biar semuanya lebih terarah. Dengan insight
            produktivitas yang simpel dan personal ,<br />
            kamu bisa fokus ke hal yang benar-benar berarti — tanpa stres
            mikirin detail kecil.
          </p>
        </div>

        {/* ==== FEATURE STATS ==== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <AnimatedContent>
            <div className="bg-white shadow-md border border-blue-100 rounded-2xl py-8 px-4 flex flex-col items-center hover:shadow-lg transition">
              <div className="p-4 bg-blue-100 rounded-2xl mb-4">
                <img src={IconPengguna} alt="Icon 1" className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">300</h3>
              <p className="text-gray-600 text-sm">Pengguna Aktif</p>
            </div>
          </AnimatedContent>

          <AnimatedContent>
            <div className="bg-white shadow-md border border-blue-100 rounded-2xl py-8 px-4 flex flex-col items-center hover:shadow-lg transition">
              <div className="p-4 bg-blue-100 rounded-2xl mb-4">
                <img
                  src={IconProduktivitas}
                  alt="Icon 2"
                  className="w-10 h-10"
                />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">130</h3>
              <p className="text-gray-600 text-sm">
                Produktivitas Terselesaikan
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent>
            <div className="bg-white shadow-md border border-blue-100 rounded-2xl py-8 px-4 flex flex-col items-center hover:shadow-lg transition">
              <div className="p-4 bg-blue-100 rounded-2xl mb-4">
                <img src={IconKeamanan} alt="Icon 3" className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">100%</h3>
              <p className="text-gray-600 text-sm">Keamanan Terjamin</p>
            </div>
          </AnimatedContent>

          <AnimatedContent>
            <div className="bg-white shadow-md border border-blue-100 rounded-2xl py-8 px-4 flex flex-col items-center hover:shadow-lg transition">
              <div className="p-4 bg-blue-100 rounded-2xl mb-4">
                <img src={IconRating} alt="Icon 4" className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">4.5</h3>
              <p className="text-gray-600 text-sm">Rating Pengguna</p>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
