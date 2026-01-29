import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import QuizCard from './quiz/quiz';
import BackgroundBirthday from './background/background'; 

function App() {
  const [gameState, setGameState] = useState<'quiz' | 'victory'>('quiz');

  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState === 'quiz' ? (
          <QuizCard 
            key="quiz-card"
            onCorrectAnswer={() => setGameState('victory')} 
          />
        ) : (
          <BackgroundBirthday
            key="victory"
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;