import {
  AturinIcon,
  Icon17,
} from "../lib/icon.jsx";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const [isDaftarClicked, setIsDaftarClicked] = useState(false);
  const [isMasukClicked, setIsMasukClicked] = useState(false);
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["beranda", "tentang", "fitur", "ulasan"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const handleDaftarClick = () => {
    setIsDaftarClicked(true);
    setTimeout(() => {
      setIsDaftarClicked(false);
      navigate("/auth/register");
    }, 100);
  };

  const handleMasukClick = () => {
    setIsMasukClicked(true);
    setTimeout(() => {
      setIsMasukClicked(false);
      navigate("/auth/login");
    }, 100);
  };

  return (
    <>
      <header
        className={`${
          isScrolled ? "fixed top-0 left-0 right-0 z-[9999]" : "relative z-20"
        } font-poppins md:flex items-center justify-between px-6 py-4 lg:max-w-[1400px] my-4 mx-4 lg:mx-auto rounded-4xl bg-white backdrop-blur-sm border-2 ${
          isScrolled ? "border-blue-500 shadow-lg" : "border-transparent"
        }`}
        style={{
          transition: 'all 0.3s ease-in-out, border-color 0.3s ease-in-out'
        }}
      >
        <div className={`flex items-center justify-between space-x-2`}>
          <span className="flex justify-between items-center font-family-poppins text-3xl font-semibold text-blue-500">
            <img className="mr-2" src={AturinIcon} />
            Aturin
          </span>

          {/* Mobile Navbar Button*/}
          <button
            className="md:hidden px-2"
            onClick={() => {
              setIsMobileMenu(!isMobileMenu);
            }}
          >
            <img src={Icon17} />
          </button>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#beranda"
            className={`font-family-poppins hover:text-gray-600 transition-all duration-300 ${
              activeSection === "beranda" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : "border-b-2 border-transparent"
            }`}
          >
            Beranda
          </a>
          <a
            href="#tentang"
            className={`font-family-poppins hover:text-gray-600 transition-all duration-300 ${
              activeSection === "tentang" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : "border-b-2 border-transparent"
            }`}
          >
            Tentang
          </a>
          <a 
            href="#fitur" 
            className={`font-family-poppins hover:text-gray-600 transition-all duration-300 ${
              activeSection === "fitur" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : "border-b-2 border-transparent"
            }`}
          >
            Fitur
          </a>
          <a 
            href="#ulasan" 
            className={`font-family-poppins hover:text-gray-600 transition-all duration-300 ${
              activeSection === "ulasan" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : "border-b-2 border-transparent"
            }`}
          >
            Ulasan
          </a>
          <div className="hidden md:flex items-center space-x-4">
            <button
              className={`bg-gray-300 border border-gray-300 rounded-xl cursor-pointer ${
                isDaftarClicked ? "pb-0" : "pb-1"
              }`}
              onClick={handleDaftarClick}
            >
              <div className="font-family-poppins bg-white rounded-xl px-4 py-1">
                Daftar
              </div>
            </button>
            <button
              className={`bg-blue-700 border border-blue-700 rounded-xl cursor-pointer ${
                isMasukClicked ? "pb-0" : "pb-1"
              }`}
              onClick={handleMasukClick}
            >
              <div className="font-family-poppins bg-blue-500 text-white border border-blue-500 rounded-xl px-4 py-1">
                Masuk
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div 
          className={`left-0 top-full w-full flex flex-col z-50 text-center md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenu 
              ? 'max-h-[500px] opacity-100 py-4 space-y-2' 
              : 'max-h-0 opacity-0 py-0 space-y-0'
          }`}
          style={{
            transform: isMobileMenu ? 'translateY(0)' : 'translateY(-20px)',
            transition: 'max-height 0.5s ease-in-out, opacity 0.5s ease-in-out, transform 0.5s ease-in-out, padding 0.5s ease-in-out'
          }}
        >
          <a
            href="#beranda"
            className="px-6 py-2 font-family-poppins hover:text-gray-600 transition-colors duration-200"
            onClick={() => setIsMobileMenu(false)}
          >
            <span className={`transition-all duration-300 ${
              activeSection === "beranda" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : ""
            }`}>
              Beranda
            </span>
          </a>
          <a
            href="#tentang"
            className="px-6 py-2 font-family-poppins hover:text-gray-600 transition-colors duration-200"
            onClick={() => setIsMobileMenu(false)}
          >
            <span className={`transition-all duration-300 ${
              activeSection === "tentang" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : ""
            }`}>
              Tentang
            </span>
          </a>
          <a
            href="#fitur"
            className="px-6 py-2 font-family-poppins hover:text-gray-600 transition-colors duration-200"
            onClick={() => setIsMobileMenu(false)}
          >
            <span className={`transition-all duration-300 ${
              activeSection === "fitur" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : ""
            }`}>
              Fitur
            </span>
          </a>
          <a
            href="#ulasan"
            className="px-6 py-2 font-family-poppins hover:text-gray-600 transition-colors duration-200"
            onClick={() => setIsMobileMenu(false)}
          >
            <span className={`transition-all duration-300 ${
              activeSection === "ulasan" 
                ? "border-b-2 border-blue-500 text-blue-500" 
                : ""
            }`}>
              Ulasan
            </span>
          </a>

          <button
            className={`bg-gray-300 border border-gray-300 rounded-xl transition-all duration-100 cursor-pointer ${
              isDaftarClicked ? "pb-0 mt-1" : "mt-0 pb-1"
            }`}
            onClick={handleDaftarClick}
          >
            <div
              className={`font-family-poppins bg-white rounded-xl px-4 py-1`}
            >
              Daftar
            </div>
          </button>

          <button
            className={`bg-blue-700 border border-blue-700 rounded-xl transition-all duration-100 cursor-pointer ${
              isMasukClicked ? "pb-0 mt-1" : "pb-1 mt-0"
            }`}
            onClick={handleMasukClick}
          >
            <div className="font-family-poppins bg-blue-500 text-white border border-blue-500 rounded-xl px-4 py-1">
              Masuk
            </div>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
