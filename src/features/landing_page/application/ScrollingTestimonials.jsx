import React from "react";

const TestimonialCard = ({ text, name, position, company, avatar }) => (
  <div className="bg-blue-500 text-white p-6 rounded-2xl mb-4">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-5 h-5 text-yellow-400 fill-current"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-sm mb-4 leading-relaxed">{text}</p>
    <div className="flex items-center">
      <img 
        src={avatar} 
        alt={`${name} profile`}
        className="w-10 h-10 rounded-full object-cover mr-3 border-2 border-white shadow-md"
      />
      <div>
        <p className="font-semibold text-sm">{name}</p>
        <p className="text-xs opacity-80">
          {position}, {company}
        </p>
      </div>
    </div>
  </div>
);

const ScrollingTestimonials = () => {
  const testimonials = [
    {
      text: "Sejak pakai Aturin, aku nggak pernah lupa jadwal kuliah atau deadline tugas lagi. Fitur pengingatnya benar-benar ngebantu banget!",
      name: "Rani",
      position: "Mahasiswa",
      company: "Teknik Informatika",
      avatar: "/assets/avatars/profile1.jpg",
    },
    {
      text: "Tampilan Aturin rapi dan gampang dipahami. Cocok banget buat orang yang sibuk tapi pengin tetap produktif.",
      name: "Saif",
      position: "Mahasiswa",
      company: "Teknik Informatika",
      avatar: "/assets/avatars/profile2.jpg",
    },
    {
      text: "Fitur alarm custom-nya keren banget! Aku bisa pilih lagu favorit buat pengingat, jadi semangat tiap kali waktunya mulai belajar.",
      name: "Rara",
      position: "Mahasiswa",
      company: "Teknik Informatika",
      avatar: "/assets/avatars/profile3.jpg",
    },
    {
      text: "Widget-nya super praktis! Aku bisa lihat jadwal hari ini langsung dari home screen tanpa buka aplikasi.",
      name: "Indah",
      position: "Mahasiswa",
      company: "Teknik Informatika",
      avatar: "/assets/avatars/profile4.jpg",
    },
  ];

  // Duplicate testimonials untuk seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="font-family-poppins min-h-screen bg-blue-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 overflow-hidden">
          {/* Left column - scrolling down */}
          <div className="md:flex-1 relative h-screen overflow-hidden">
            <div className="animate-scroll-down flex flex-col">
              {duplicatedTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`left-${index}`}
                  text={testimonial.text}
                  name={testimonial.name}
                  position={testimonial.position}
                  company={testimonial.company}
                  avatar={testimonial.avatar}
                />
              ))}
            </div>
          </div>

          {/* Right column - scrolling up */}
          <div className="hidden md:block md:flex-1 relative h-screen overflow-hidden">
            <div className="animate-scroll-up flex flex-col">
              {duplicatedTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`right-${index}`}
                  text={testimonial.text}
                  name={testimonial.name}
                  position={testimonial.position}
                  company={testimonial.company}
                  avatar={testimonial.avatar}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-down {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0%);
          }
        }

        @keyframes scroll-up {
          0% {
            transform: translateY(0%);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        .animate-scroll-down {
          animation: scroll-down 30s linear infinite;
        }

        .animate-scroll-up {
          animation: scroll-up 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ScrollingTestimonials;
