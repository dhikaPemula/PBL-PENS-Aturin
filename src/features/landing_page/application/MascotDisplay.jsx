import * as motion from "motion/react-client";

export default function MascotDisplay() {
  return (
    <div className="relative w-full flex items-center justify-center py-8 sm:py-12 md:py-16 z-0">
      {/* Container for positioning mascots */}
      <div className="relative w-full max-w-4xl h-64 sm:h-80 md:h-96 lg:h-[450px]">
        {/* MascotTime - Positioned on the right side */}
        <motion.div
          className="absolute right-4 sm:right-8 md:right-12 top-3/4 -translate-y-1/2 w-20 sm:w-28 md:w-40 lg:w-40 z-20"
          initial={{ opacity: 0, x: 50, rotate: -10 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <img
            src="/assets/landing_page/feature_section/MascotTime.png"
            alt="Mascot Time"
            className="w-full h-auto object-contain z-20"
          />
        </motion.div>

        {/* Mockup - Centered */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <img
            src="/assets/landing_page/feature_section/mockups.png"
            alt="Feature Mockup"
            className="w-full sm:w-4/5 md:w-11/12 max-w-4xl px-4 sm:px-6 md:px-8"
          />
        </motion.div>

        {/* MascotPencil - Positioned on the left side */}
        <motion.div
          className="absolute left-4 sm:left-6 md:left-8 lg:left-12 top-0 sm:-top-4 md:-top-8 w-20 sm:w-28 md:w-40 lg:w-30 z-0"
          initial={{ opacity: 0, x: -50, rotate: 10 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, rotate: -5 }}
        >
          <img
            src="/assets/landing_page/feature_section/MascotPencil.png"
            alt="Mascot Pencil"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    </div>
  );
}
