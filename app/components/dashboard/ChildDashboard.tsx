'use client';

import { useState, useEffect } from 'react';
import { getUserSessions, getUserTokens } from '../../services/database';
import { GameSession, Token } from '../../types/database';
import { Button } from '../DemoComponents';

interface ChildDashboardProps {
  userId: string;
}

export function ChildDashboard({ userId }: ChildDashboardProps) {
  const [sessions, setSessions] = useState<GameSession[]>([]);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'history' | 'tokens'>('history');

  useEffect(() => {
    if (userId) {
      loadData();
    }
  }, [userId]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [sessionsData, tokensData] = await Promise.all([
        getUserSessions(userId),
        getUserTokens(userId)
      ]);
      
      setSessions(sessionsData);
      setTokens(tokensData);
    } catch (error) {
      console.error('Error loading child data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTotalTokens = () => {
    return tokens.reduce((sum, token) => sum + token.amount, 0);
  };

  const getMintedTokens = () => {
    return tokens
      .filter(token => token.isMinted)
      .reduce((sum, token) => sum + token.amount, 0);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Your Dashboard</h2>
      
      <div className="flex items-center justify-between mb-6">
        <div className="stats flex gap-4">
          <div className="stat p-3 bg-blue-50 rounded-lg">
            <div className="stat-title text-xs text-gray-500">Total Games</div>
            <div className="stat-value text-xl">{sessions.length}</div>
          </div>
          <div className="stat p-3 bg-green-50 rounded-lg">
            <div className="stat-title text-xs text-gray-500">Total Tokens</div>
            <div className="stat-value text-xl">{getTotalTokens()}</div>
          </div>
          <div className="stat p-3 bg-yellow-50 rounded-lg">
            <div className="stat-title text-xs text-gray-500">Minted Tokens</div>
            <div className="stat-value text-xl">{getMintedTokens()}</div>
          </div>
        </div>
      </div>
      
      <div className="tabs flex border-b mb-4">
        <button 
          className={`tab py-2 px-4 ${activeTab === 'history' ? 'border-b-2 border-blue-500 font-medium' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Game History
        </button>
        <button 
          className={`tab py-2 px-4 ${activeTab === 'tokens' ? 'border-b-2 border-blue-500 font-medium' : ''}`}
          onClick={() => setActiveTab('tokens')}
        >
          Tokens
        </button>
      </div>
      
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {activeTab === 'history' && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Game History</h3>
              
              {sessions.length === 0 ? (
                <p>No game history found. Start playing to earn tokens!</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Difficulty</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Game Mode</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tokens Earned</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {sessions.map((session) => (
                        <tr key={session.id}>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {new Date(session.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {session.score}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap capitalize">
                            {session.difficulty}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap capitalize">
                            {session.gameMode}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {session.tokensEarned}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'tokens' && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Your Tokens</h3>
              
              {tokens.length === 0 ? (
                <p>No tokens found. Play games to earn tokens!</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {tokens.map((token) => (
                        <tr key={token.id}>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {new Date(token.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {token.amount} tokens
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {token.isMinted ? (
                              <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                                Minted
                              </span>
                            ) : (
                              <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap">
                            {token.isMinted ? (
                              <Button variant="outline" size="sm">
                                View on Base
                              </Button>
                            ) : (
                              <Button variant="primary" size="sm">
                                Mint Token
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}