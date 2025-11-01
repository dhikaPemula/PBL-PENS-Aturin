import Header from "./Header";
import HeroSectionBaru from "./HeroSection";

function UpperSection() {
  return (
    <section className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle 500px at 50% 200px, rgba(82,99,243,0.26), transparent)",
          }}
        />
      </div>
      <div className="relative z-10">
        {/* Header */}
        <Header />

        {/* Hero Section */}

        <HeroSectionBaru />
      </div>

      {/* Content Overlay */}
    </section>
  );
}

export default UpperSection;
