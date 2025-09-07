"use client";

import { ReactNode } from 'react';

type GameCardProps = {
  title: string;
  description: string;
  color: 'blue' | 'red';
  onClick: () => void;
  selected?: boolean;
  children?: ReactNode;
};

export function GameCard({
  title,
  description,
  color,
  onClick,
  selected = false,
  children,
}: GameCardProps) {
  const colorClasses = {
    blue: 'bg-blue-100 border-blue-300 hover:bg-blue-200',
    red: 'bg-red-100 border-red-300 hover:bg-red-200',
  };

  const selectedClasses = selected
    ? 'ring-4 ring-offset-2 ring-opacity-50 ' + 
      (color === 'blue' ? 'ring-blue-500' : 'ring-red-500')
    : '';

  return (
    <div
      className={`
        ${colorClasses[color]} 
        ${selectedClasses} 
        cursor-pointer rounded-xl p-4 border transition-all
        transform hover:scale-105 w-full max-w-[150px]
      `}
      onClick={onClick}
    >
      <div className="text-center">
        <h3 className="font-bold text-lg mb-1">{title}</h3>
        <p className="text-sm">{description}</p>
        {children}
      </div>
    </div>
  );
}