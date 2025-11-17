import Assets from "../../../core/lib/Assets.jsx";
import ScrollingTestimonials from "./ScrollingTestimonials.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TestimonialSection() {
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
      navigate("/auth/login");
    }, 100);
  };

  return (
    <>
      {/* Testimonials Section */}
      <section id="ulasan" className="font-family-poppins py-8 sm:py-10 md:py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-[1400px] mx-auto bg-blue-100 rounded-2xl sm:rounded-3xl px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-start">
            <div className="flex flex-col justify-center items-center lg:items-start h-full">
              <h2 className="mt-4 sm:mt-6 lg:mt-0 text-3xl sm:text-4xl md:text-5xl px-2 sm:px-4 md:px-5 text-gray-800 mb-4 sm:mb-6 text-center lg:text-left">
                Apa kata mereka?
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 px-2 sm:px-4 md:px-5 md:pr-20 text-center lg:text-left">
                Cerita nyata dari para pengguna yang merasakan manfaat Aturin
                dalam aktivitas harian mereka.
              </p>
              <button
                className={`bg-blue-700 border border-blue-700 rounded-xl cursor-pointer ${
                  isClicked ? "pb-0 mt-1" : "pb-1 mt-0"
                } mx-auto lg:ml-4 w-full sm:w-auto`}
                onClick={handleClick}
              >
                <div className="bg-blue-500 text-white rounded-xl px-6 py-3 text-sm sm:text-base font-semibold">
                  Coba Sekarang
                </div>
              </button>
            </div>

            <div className="w-full">
              <ScrollingTestimonials />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TestimonialSection;
