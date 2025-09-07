"use client";

import { useState } from 'react';
import { Button } from '../DemoComponents';
import { Transaction, TransactionButton } from '@coinbase/onchainkit/transaction';
import { useAccount } from 'wagmi';
import { mintTokens, useMintTokens } from '../../services/tokenService';

type GameOverProps = {
  score: number;
  onRestart: () => void;
  onHome: () => void;
};

export function GameOver({ score, onRestart, onHome }: GameOverProps) {
  const { isConnected, address } = useAccount();
  const { mintTokensOnChain } = useMintTokens();
  const [tokenId, setTokenId] = useState<string | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isTokenClaimed, setIsTokenClaimed] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-2">Game Over!</h2>
      <div className="text-center mb-6">
        <p className="text-lg">Your score:</p>
        <p className="text-4xl font-bold text-[var(--app-accent)] mb-2">{score}</p>
        <p className="text-sm">You earned {score} tokens!</p>
      </div>

      {isConnected ? (
        <Transaction
          onSuccess={async () => {
            if (!address) return;
            try {
              setIsClaiming(true);
              // First create a token record in the database
              // In a real implementation, you would use the actual user ID and game session ID
              const token = await mintTokens('user123', 'session123', score);
              // Then mint the token on the blockchain
              if (token) {
                await mintTokensOnChain(token.id, score);
                setTokenId(token.id);
                setIsTokenClaimed(true);
              }
            } catch (error) {
              console.error('Error claiming tokens:', error);
            } finally {
              setIsClaiming(false);
            }
          }}
        >
          <TransactionButton
            className="w-full mb-4 bg-[var(--app-accent)] hover:bg-[var(--app-accent-hover)] text-white font-medium py-2 px-4 rounded-lg"
            disabled={isClaiming || isTokenClaimed}
          />
        </Transaction>
      ) : (
        <p className="text-sm mb-4">Connect wallet to claim tokens</p>
      )}

      <div className="flex space-x-4 w-full">
        <Button
          variant="primary"
          className="flex-1"
          onClick={onRestart}
        >
          Play Again
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={onHome}
        >
          Home
        </Button>
      </div>
    </div>
  );
}