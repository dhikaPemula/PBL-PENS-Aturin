import * as motion from "motion/react-client";

export default function ScrollTriggered() {
  return (
    <div style={container}>
      {mockup.map(([cardImage, hueA, hueB], i) => (
        <Card i={i} cardImage={cardImage} hueA={hueA} hueB={hueB} key={i} />
      ))}
    </div>
  );
}

// Export Card component untuk digunakan di component lain
export function Card({ cardImage, hueA, hueB, i, isMobile = false, isWebApp = false }) {
  const background = `linear-gradient(306deg, ${hueA}, ${hueB})`;
  
  // Ukuran berbeda untuk mobile, desktop, dan web app
  let cardSize;
  if (isMobile && isWebApp) {
    cardSize = { width: 600, height: 350 }; // Mobile view + Web App - laptop diperbesar
  } else if (isMobile) {
    cardSize = { width: 250, height: 350 }; // Mobile view + Mobile tab - portrait kecil
  } else if (isWebApp) {
    cardSize = { width: 1000, height: 600 }; // Desktop + Web App - landscape lebar
  } else {
    cardSize = { width: 450, height: 600 }; // Desktop + Mobile tab - portrait
  }
  
  const splashScale = isMobile ? 1 : 1.5; // Scale splash
  const splashTop = isMobile ? 60 : 150; // Posisi splash

  // Wrapper untuk clip bottom saja
  const clipWrapperStyle = {
    position: "relative",
    overflow: "hidden", // Hidden untuk memotong
    paddingLeft: "150px", // Beri ruang kiri agar splash tidak terpotong
    paddingRight: "175px", // Beri ruang kanan agar splash tidak terpotong
    paddingTop: "80px", // Beri ruang atas agar splash tidak terpotong
    marginLeft: "-150px", // Kompensasi padding kiri
    marginRight: "-150px", // Kompensasi padding kanan
    marginTop: "-120px", // Kompensasi padding atas
    zIndex: 1, // Pastikan lebih rendah dari tab button
    // paddingBottom: 0 - Sengaja tidak ada, biar bawah terpotong
  };

  return (
    <div style={clipWrapperStyle}>
      <motion.div
        className={`card-container-${i}`}
        style={cardContainer}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ amount: 0.8 }}
      >
        <div 
          style={{ 
            ...splash, 
            background,
            top: splashTop,
            transform: `translateX(-50%) scale(${splashScale})`,
          }} 
        />
        <motion.div 
          style={{
            ...card,
            width: cardSize.width,
            height: cardSize.height,
          }} 
          variants={cardVariants} 
          className="card"
        >
          <img
            src={cardImage}
            alt={`Mockup Card ${i + 1}`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

const cardVariants = {
  offscreen: {
    y: 200,
  },
  onscreen: {
    y: 50,
    rotate: -10,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

// =================== Styles ===================

const container = {
  margin: "50px auto",
  paddingBottom: 0,
  width: "100%",
};

const cardContainer = {
  overflow: "visible", // Tetap visible di inner container
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  paddingTop: 60,
  paddingBottom: 50,
  marginBottom: 0,
};

const splash = {
  position: "absolute",
  top: 130,
  left: "55%",
  transform: "translateX(-50%) scale(1.5)",
  width: 500,
  height: 450,
  clipPath: `path("M 0 303.5 C 0 292.454 8.995 285.101 20 283.5 L 460 219.5 C 470.085 218.033 480 228.454 480 239.5 L 500 430 C 500 441.046 491.046 450 480 450 L 20 450 C 8.954 450 0 441.046 0 430 Z")`,
};

const card = {
  fontSize: 164,
  width: 450,
  height: 600,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "transparent",
  transformOrigin: "10% 60%",
  position: "relative",
  zIndex: 2, // Pastikan tidak terlalu tinggi agar tidak menutupi tab button
};
