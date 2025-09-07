"use client";

type TimerProps = {
  timeLeft: number;
};

export function Timer({ timeLeft }: TimerProps) {
  // Calculate color based on time left
  const getColorClass = () => {
    if (timeLeft > 15) return 'text-green-500';
    if (timeLeft > 5) return 'text-yellow-500';
    return 'text-red-500 animate-pulse';
  };

  return (
    <div className="flex flex-col items-center">
      <span className="text-sm font-medium">Time Left</span>
      <span className={`text-3xl font-bold ${getColorClass()}`}>{timeLeft}</span>
    </div>
  );
}