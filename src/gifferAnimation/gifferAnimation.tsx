import { motion } from 'framer-motion';
import { useState } from 'react';
import gif from '../assets/dance.gif'


const DiagonalAnimation = () => {
  const [randomEffect, setRandomEffect] = useState({ scale: 1, filter: "brightness(1)" });


  const triggerRandomEffect = () => {
    const scales = [0.5, 1.2, 1.8, 2.5]; 
    const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff"]; 
    
    setRandomEffect({
      scale: scales[Math.floor(Math.random() * scales.length)],
      filter: `drop-shadow(0 0 20px ${colors[Math.floor(Math.random() * colors.length)]}) brightness(1.5)`
    });

    setTimeout(() => {
      setRandomEffect({ scale: 1, filter: "brightness(1)" });
    }, 200);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden">
      <motion.img
        src={gif}
        className="w-32 md:w-48"
        animate={{
          x: ["0vw", "45vw", "-45vw", "45vw", "-45vw", "0vw"],
          y: ["0vh", "-45vh", "45vh", "-45vh", "45vh", "0vh"],
          rotate: [0, 360, 720, 1080, 1440],
          scale: randomEffect.scale,
          filter: randomEffect.filter,
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        onUpdate={(latest) => {
          const x = typeof latest.x === 'string' ? parseFloat(latest.x) : latest.x;
          const y = typeof latest.y === 'string' ? parseFloat(latest.y) : latest.y;

          if (Math.abs(x as number) >= 44 || Math.abs(y as number) >= 44) {
            triggerRandomEffect();
          }
        }}
      />
    </div>
  );
};

export default DiagonalAnimation;