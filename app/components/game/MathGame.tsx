"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '../DemoComponents';
import { GameCard } from './GameCard';
import { Timer } from './Timer';
import { ScoreBoard } from './ScoreBoard';
import { generateMathProblem } from '../../utils/mathProblems';
import { ProblemDisplay } from './ProblemDisplay';
import { GameOver } from './GameOver';
import { AuthForm } from '../auth/AuthForm';

type Difficulty = 'easy' | 'medium' | 'hard';
type GameMode = 'static' | 'dynamic';

export function MathGame() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentProblem, setCurrentProblem] = useState<{ question: string; answer: number } | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [gameMode, setGameMode] = useState<GameMode>('static');

  // Generate a new math problem based on current difficulty
  const generateNewProblem = useCallback(() => {
    const problem = generateMathProblem(difficulty);
    setCurrentProblem(problem);
    setUserAnswer('');
  }, [difficulty]);

  // Start the game
  const startGame = useCallback(() => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
    setTimeLeft(30);
    generateNewProblem();
  }, [generateNewProblem]);

  // Handle user answer submission
  const handleSubmitAnswer = useCallback(() => {
    if (!currentProblem) return;
    
    const numAnswer = Number(userAnswer);
    if (numAnswer === currentProblem.answer) {
      setScore(prevScore => prevScore + 1);
      
      // In dynamic mode, increase difficulty after every 3 correct answers
      if (gameMode === 'dynamic' && (score + 1) % 3 === 0) {
        if (difficulty === 'easy') setDifficulty('medium');
        else if (difficulty === 'medium') setDifficulty('hard');
      }
    }
    
    generateNewProblem();
  }, [currentProblem, userAnswer, score, difficulty, gameMode, generateNewProblem]);

  // Handle key press for submitting answer
  const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmitAnswer();
    }
  }, [handleSubmitAnswer]);

  // Timer effect
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setGameOver(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  // Game mode selection
  const selectGameMode = (mode: GameMode) => {
    setGameMode(mode);
  };

  // Difficulty selection (only for static mode)
  const selectDifficulty = (level: Difficulty) => {
    setDifficulty(level);
  };

  // Restart game
  const restartGame = () => {
    startGame();
  };

  // Handle successful authentication
  const handleAuthSuccess = useCallback(() => {
    setIsAuthenticated(true);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 p-4">
        <h1 className="text-3xl font-bold text-center mb-6">MathSec Challenge</h1>
        <p className="text-center mb-4">Sign in to start playing!</p>
        <AuthForm onSuccess={handleAuthSuccess} />
      </div>
    );
  }

  if (!gameStarted) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 p-4">
        <h1 className="text-3xl font-bold text-center mb-6">MathSec Challenge</h1>
        <p className="text-center mb-4">Solve as many math problems as you can in 30 seconds!</p>
        
        <div className="flex flex-col space-y-4 w-full max-w-md">
          <h2 className="text-xl font-semibold">Choose Game Mode:</h2>
          <div className="flex space-x-4 justify-center">
            <GameCard 
              title="Static" 
              description="Fixed difficulty level" 
              color="blue"
              onClick={() => selectGameMode('static')}
              selected={gameMode === 'static'}
            />
            <GameCard 
              title="Dynamic" 
              description="Gets harder as you progress" 
              color="red"
              onClick={() => selectGameMode('dynamic')}
              selected={gameMode === 'dynamic'}
            />
          </div>
        </div>
        
        {gameMode === 'static' && (
          <div className="flex flex-col space-y-4 w-full max-w-md mt-4">
            <h2 className="text-xl font-semibold">Choose Difficulty:</h2>
            <div className="flex space-x-4 justify-center">
              <Button 
                variant={difficulty === 'easy' ? 'primary' : 'outline'}
                onClick={() => selectDifficulty('easy')}
              >
                Easy
              </Button>
              <Button 
                variant={difficulty === 'medium' ? 'primary' : 'outline'}
                onClick={() => selectDifficulty('medium')}
              >
                Medium
              </Button>
              <Button 
                variant={difficulty === 'hard' ? 'primary' : 'outline'}
                onClick={() => selectDifficulty('hard')}
              >
                Hard
              </Button>
            </div>
          </div>
        )}
        
        <Button 
          variant="primary" 
          size="lg" 
          className="mt-8 w-full max-w-xs"
          onClick={startGame}
        >
          Start Game
        </Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <GameOver 
        score={score} 
        onRestart={restartGame} 
        onHome={() => setGameStarted(false)}
      />
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="flex justify-between items-center w-full max-w-md mb-6">
        <Timer timeLeft={timeLeft} />
        <ScoreBoard score={score} />
      </div>
      
      {currentProblem && (
        <ProblemDisplay 
          problem={currentProblem.question} 
          userAnswer={userAnswer}
          onAnswerChange={setUserAnswer}
          onSubmit={handleSubmitAnswer}
          onKeyPress={handleKeyPress}
        />
      )}
    </div>
  );
}