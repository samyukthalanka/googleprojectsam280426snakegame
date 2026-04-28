import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 140;

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    onScoreChange(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        const nextScore = score + 10;
        setScore(nextScore);
        onScoreChange(nextScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, score, onScoreChange, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  const tick = useCallback((timestamp: number) => {
    if (!isPaused && !isGameOver) {
      const elapsed = timestamp - lastUpdateRef.current;
      const speed = Math.max(40, BASE_SPEED - Math.floor(score / 40) * 8);
      if (elapsed > speed) {
        moveSnake();
        lastUpdateRef.current = timestamp;
      }
    }
    gameLoopRef.current = requestAnimationFrame(tick);
  }, [isPaused, isGameOver, score, moveSnake]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(tick);
    return () => { if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current); };
  }, [tick]);

  return (
    <div className="relative flex flex-col items-center gap-4 bg-black border-4 border-cyan-900 group">
      {/* HUD Bar */}
      <div className="w-full flex justify-between p-2 bg-cyan-900/20 border-b-2 border-cyan-900 text-[10px] font-black tracking-widest text-cyan-500">
        <span className="animate-pulse">_CORE_ACTIVITY: ACTIVE</span>
        <span className="text-magenta-500">SCORE: {score.toString().padStart(4, '0')}</span>
      </div>

      <div className="relative grid grid-cols-20 grid-rows-20 w-[400px] h-[400px] bg-[#050505] p-1">
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={i}
              className={`w-full h-full border-[0.5px] border-white/5 ${
                isHead 
                  ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-20 glitch-text' 
                  : isSnake 
                    ? 'bg-cyan-950 z-10' 
                    : isFood 
                      ? 'bg-magenta-500 shadow-[0_0_15px_#d946ef] animate-[glitch_0.1s_infinite] z-10'
                      : ''
              }`}
            />
          );
        })}

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-black/90 backdrop-blur-md border-8 border-magenta-500/10"
            >
              <div className="text-center p-8 glitch-text">
                {isGameOver ? (
                  <>
                    <h2 className="text-6xl font-black text-magenta-500 mb-2 italic tracking-tighter">DATA_LOSS</h2>
                    <p className="text-[10px] text-cyan-900 mb-8 tracking-[0.5em] font-black uppercase">REBOOT_REQUIRED</p>
                    <button
                      onClick={resetGame}
                      className="px-10 py-4 bg-transparent border-4 border-cyan-400 text-cyan-400 font-black uppercase tracking-[0.2em] hover:bg-cyan-400 hover:text-black transition-all"
                    >
                      Init_Seq
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-6xl font-black text-cyan-400 mb-2 italic tracking-tighter">HALTED</h2>
                    <p className="text-[10px] text-cyan-900 mb-8 tracking-[0.5em] font-black uppercase">SYSTEM_IDLE</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-10 py-4 bg-magenta-500 text-white font-black uppercase tracking-[0.2em] border-4 border-transparent hover:border-magenta-500 hover:bg-transparent hover:text-magenta-500 transition-all"
                    >
                      Resume_All
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Data */}
      <div className="w-full flex justify-between p-2 bg-cyan-900/10 border-t-2 border-cyan-900/50 text-[8px] font-mono text-cyan-900">
         <span>COORD: X{snake[0].x} Y{snake[0].y}</span>
         <div className="flex gap-2">
            <div className="w-2 h-2 bg-cyan-500 animate-pulse" />
            <div className="w-2 h-2 bg-magenta-500 animate-bounce" />
            <div className="w-2 h-2 bg-cyan-500 animate-pulse" />
         </div>
      </div>
    </div>
  );
};
