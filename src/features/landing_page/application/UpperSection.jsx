import Header from "./Header";
import HeroSectionBaru from "./HeroSection";

function UpperSection() {
  return (
    <section className="relative pb-4 sm:pb-6 md:pb-8">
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
