import Box from "../../../../public/assets/landing_page/quotes_section/Box.png";
import QuoteIcon from "../../../../public/assets/landing_page/quotes_section/QuoteIcon.png";
import Stephen from "../../../../public/assets/landing_page/quotes_section/Stephen.png";

function QuotesSection() {
  return (
    <section
      id="quotes"
      className="font-family-poppins bg-white px-4 sm:px-6 py-6 sm:py-8 md:py-10 text-center"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Container dengan background Box.png */}
        <div
          className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 lg:p-16 xl:p-20 min-h-[250px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-[400px] flex flex-col items-center justify-center w-full"
          style={{
            backgroundImage: `url(${Box})`,
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Quote Icon di atas teks */}
          <img
            src={QuoteIcon}
            alt="Quote Icon"
            className="w-12 sm:w-16 md:w-20 lg:w-24 xl:w-28 mb-3 sm:mb-4 md:mb-6"
          />

          {/* Isi Quote */}
          <blockquote className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-gray-600 leading-relaxed mb-3 sm:mb-4 md:mb-6 lg:mb-8 px-2 sm:px-4">
            Keseimbangan bukan ditemukan, tapi <br className="hidden sm:block" />
            diciptakan dari cara kita mengatur waktu.
          </blockquote>

          <div className="flex flex-row items-center">
            <img
              src={Stephen}
              alt="Stephen R. Covey"
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full mr-3 sm:mr-4"
            />
            <div className="text-left">
              <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-bold text-blue-500">
                Stephen R. Covey
              </p>
              <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-blue-500 font-medium">
                Motivator & Ahli Produktivitas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuotesSection;
