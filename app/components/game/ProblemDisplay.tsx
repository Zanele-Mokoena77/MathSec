"use client";

import { Button } from '../DemoComponents';

type ProblemDisplayProps = {
  problem: string;
  userAnswer: string;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
};

export function ProblemDisplay({
  problem,
  userAnswer,
  onAnswerChange,
  onSubmit,
  onKeyPress,
}: ProblemDisplayProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md" data-testid="problem-display">
      <div className="text-center mb-4">
        <h2 className="text-3xl font-bold mb-6">{problem}</h2>
        <div className="flex space-x-2">
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => onAnswerChange(e.target.value)}
            onKeyPress={onKeyPress}
            className="w-full text-2xl p-3 border rounded-lg text-center"
            autoFocus
          />
          <Button
            variant="primary"
            size="lg"
            onClick={onSubmit}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}