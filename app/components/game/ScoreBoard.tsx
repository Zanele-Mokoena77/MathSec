"use client";

type ScoreBoardProps = {
  score: number;
};

export function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-sm font-medium">Score</span>
      <span className="text-3xl font-bold text-[var(--app-accent)]">{score}</span>
    </div>
  );
}