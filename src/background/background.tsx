import { motion } from 'framer-motion';
import foto1 from '../assets/andre.jpg';
import foto2 from '../assets/admre2.jpg';
import foto3 from '../assets/adnre3.jpeg';
import DiagonalAnimation from '../gifferAnimation/gifferAnimation';
import { useRef, useEffect } from 'react';
import saveiro from '../assets/saveiro.mp3';
import confetti from 'canvas-confetti';

const BirthdayBackground = () => {
  const images = [foto1, foto2, foto3];
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(err => {
        console.log("O navegador bloqueou o autoplay.", err);
      });
    }
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
      <audio ref={audioRef} src={saveiro} />
      
      <div className="absolute inset-0 z-30 pointer-events-none">
        <DiagonalAnimation />
      </div>

      <div className="absolute inset-0 flex flex-col md:flex-row">
        {images.map((imgSrc, index) => (
          <motion.img
            key={index}
            src={imgSrc}
            alt={`Birthday Background ${index + 1}`}
            className="w-full h-1/3 md:w-1/3 md:h-full object-cover opacity-30 blur-[2px] transition-all duration-500"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 1 + index * 0.2 }}
          />
        ))}
      </div>

      <motion.h1 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative z-20 text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-center uppercase drop-shadow-2xl px-4
                   bg-gradient-to-r from-red-500 via-yellow-300 to-green-500 text-transparent bg-clip-text
                   animate-pulse leading-tight"
      >
        FELIZ <br className="md:hidden" /> ANIVERSÁRIO
      </motion.h1>
    </div>
  );
};

export default BirthdayBackground;