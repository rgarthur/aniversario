import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { AiFillSound } from "react-icons/ai";
import binbin from "../assets/binbin.mp3";
import errou from "../assets/errou.mp3";

interface QuizProps {
  onCorrectAnswer: () => void;
}

const QuizCard = ({ onCorrectAnswer }: QuizProps) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const errorAudioRef = useRef<HTMLAudioElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(err => {
        console.error("Erro ao tocar áudio:", err);
      });
      setIsPlaying(true);
    }
  };

  const options = [
    "ABLINGLINBLINBLONBLONBLINBLINBLONBLAI",
    "BRINGLINGLINGLONGLONGLENGANGLENGLEN",
    "BRANGANGANGENGANGENGANGINGIN",
    "BINBIN"
  ];

  const handleConfirm = () => {
    if (selectedOption === 3) {
      onCorrectAnswer();
    } else {
      if (errorAudioRef.current) {
        errorAudioRef.current.currentTime = 0; 
        errorAudioRef.current.play().catch(err => console.error(err));
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 p-4 z-50">
      <audio 
        ref={audioRef} 
        src={binbin}
        onEnded={() => setIsPlaying(false)}
        className="hidden"
      />

      <audio ref={errorAudioRef} src={errou} className="hidden" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-3xl bg-gradient-to-b from-blue-900 to-black p-6 md:p-8 rounded-3xl border-4 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]"
      >
        <button 
          onClick={toggleAudio}
          className={`
            absolute -top-4 -right-4 md:-top-6 md:-right-6 flex items-center justify-center
            p-3 rounded-full border-none text-white text-xl md:text-2xl transition-all
            shadow-[0_0_5px_7px_#1475ec73] hover:scale-110 active:scale-95 z-50
            ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-[#1474ec]'}`}
        >
          <AiFillSound />
        </button>

        <div className="bg-blue-800 border-2 border-blue-400 p-4 md:p-6 rounded-2xl mb-6 md:mb-8 shadow-inner">
          <h2 className="text-lg md:text-2xl font-bold text-white text-center drop-shadow-md leading-tight">
            SEGUNDO O CANTOR CRAZY FROG, EM SUA CANÇÃO, O QUE ELE QUER?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelectedOption(index)}
              className={`relative flex items-center p-3 md:p-4 rounded-full border-2 transition-all duration-300 group
                ${selectedOption === index 
                  ? 'bg-yellow-500 border-white text-blue-900 shadow-[0_0_15px_#fff]' 
                  : 'bg-blue-900 border-blue-400 text-white hover:bg-blue-700'
                }`}
            >
              <span className={`flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-full border-2 mr-3 font-black text-sm md:text-base
                ${selectedOption === index ? 'bg-blue-900 text-white' : 'bg-yellow-500 text-blue-900 border-blue-900'}`}>
                {String.fromCharCode(65 + index)}
              </span>
              
              <span className="font-semibold uppercase tracking-wider text-xs md:text-sm text-left break-words overflow-hidden leading-tight">
                {option}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 md:mt-10 flex justify-center">
          <button
            disabled={selectedOption === null}
            className={`px-8 md:px-12 py-3 rounded-full font-black uppercase tracking-widest border-b-4 text-xs md:text-base transition-all
              ${selectedOption !== null 
                ? 'bg-green-500 border-green-700 text-white hover:scale-105 active:border-b-0 active:translate-y-1 cursor-pointer' 
                : 'bg-gray-600 border-gray-800 text-gray-400 cursor-not-allowed opacity-50'
              }`}
            onClick={handleConfirm}
          >
            {selectedOption !== null ? "Está certo disso?" : "Selecione uma opção"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default QuizCard;