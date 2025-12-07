'use client'
import React, { useEffect, useState } from 'react'

const Page = () => {
  const [timer, setTimer] = useState(3);
  const [activePattern, setActivePattern] = useState([]); 
  const [userClicks, setUserClicks] = useState([]);
  const [gameState, setGameState] = useState('idle'); 

  useEffect(() => {
    let interval;
    if (gameState === 'memorize' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 500);
    } else if (gameState === 'memorize' && timer === 0) {
      setGameState('guess'); 
    }
    return () => clearInterval(interval);
  }, [gameState, timer]);

  const handleStart = () => {
    const allPrimes = [2, 3, 5, 7, 11, 13, 17, 19, 23];
    const shuffled = allPrimes.sort(() => 0.5 - Math.random());
    const selectedSix = shuffled.slice(0, 6);

    setActivePattern(selectedSix);
    setUserClicks([]);
    setTimer(3);
    setGameState('memorize');
  };

  const handleBoxClick = (index) => {
    if (gameState !== 'guess') return;
    if (userClicks.includes(index)) return; 

    if (activePattern.includes(index)) {
      const newClicks = [...userClicks, index];
      setUserClicks(newClicks);

      if (newClicks.length === 6) {
        setGameState('won');
      }
    } else {
      setGameState('lost');
    }
  };

  return (
    <div className='relative h-screen w-full flex flex-col justify-center items-center bg-zinc-800'>

      <div className='absolute top-10 right-10 text-white font-mono flex flex-col items-end'>
        <h1 className='text-xl'>
          Timer: <span className={timer <= 1 ? "text-red-500 font-bold" : ""}>{timer}</span> sec
        </h1>
        <h2 className={`text-2xl font-bold uppercase mt-2
          ${gameState === 'won' ? 'text-green-500' : ''}
          ${gameState === 'lost' ? 'text-red-500' : ''}
          ${gameState === 'guess' ? 'text-blue-400' : ''}
        `}>
          {gameState === 'idle' && "Ready?"}
          {gameState === 'memorize' && "Watch!"}
          {gameState === 'guess' && "Guess!"}
          {gameState === 'won' && "You Won!"}
          {gameState === 'lost' && "Game Over"}
        </h2>
      </div>

      <div className={`size-[500px] bg-zinc-950 grid grid-cols-5 grid-rows-5 gap-1 rounded-lg shadow-2xl p-1
        ${gameState === 'lost' ? 'border-2 border-red-500' : ''}
        ${gameState === 'won' ? 'border-2 border-green-500' : ''}
      `}>
        {Array.from({ length: 25 }).map((_, index) => {
          
          const isPartOfPattern = activePattern.includes(index);
          const isClicked = userClicks.includes(index);
          
          let cellColor = 'bg-zinc-700 hover:bg-zinc-600';

          if (gameState === 'memorize' && isPartOfPattern) {
            cellColor = 'bg-yellow-400 scale-105 shadow-[0_0_15px_#facc15]';
          } 
          
          else if (gameState === 'guess' || gameState === 'won' || gameState === 'lost') {
            if (isClicked && isPartOfPattern) {
              cellColor = 'bg-emerald-500 shadow-[0_0_15px_#10b981]'; 
            } else if (gameState === 'lost' && !isPartOfPattern && index === userClicks[userClicks.length - 1]) {
               cellColor = 'bg-red-500'; 
            } else if (gameState === 'lost' && isPartOfPattern) {
               cellColor = 'bg-yellow-400/50'; 
            }
          }

          return (
            <div 
              key={index} 
              onClick={() => handleBoxClick(index)}
              className={`rounded-sm cursor-pointer transition-all duration-200 ${cellColor}`}
            >
            </div>
          )
        })}
      </div>

      <button 
        onClick={handleStart} 
        disabled={gameState === 'memorize' || gameState === 'guess'}
        className={`mt-10 text-lg rounded px-6 py-2 text-white font-semibold transition-all
          ${gameState === 'memorize' || gameState === 'guess'
            ? 'bg-zinc-600 cursor-not-allowed opacity-50' 
            : 'bg-emerald-600 hover:bg-emerald-500 cursor-pointer shadow-lg'
          }`}
      >
        {gameState === 'idle' ? "Start Game" : "Restart"}
      </button>

    </div>
  )
}

export default Page