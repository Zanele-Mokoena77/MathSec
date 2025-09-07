// Database schema types for MathSec

export interface User {
  id: string;
  email: string;
  name?: string;
  walletAddress?: string;
  isParent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface GameSession {
  id: string;
  userId: string;
  score: number;
  difficulty: 'easy' | 'medium' | 'hard';
  gameMode: 'static' | 'dynamic';
  tokensEarned: number;
  createdAt: Date;
}

export interface Token {
  id: string;
  userId: string;
  gameSessionId: string;
  tokenId?: string; // On-chain token ID
  amount: number;
  isMinted: boolean;
  createdAt: Date;
  mintedAt?: Date;
}

export interface ParentChild {
  parentId: string;
  childId: string;
  createdAt: Date;
}