"use client";

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Button } from '../DemoComponents';
import { getParentChildren, getUserTokens } from '../../services/database';
import { User, Token } from '../../types/database';

export function ParentDashboard() {
  const { address, isConnected } = useAccount();
  const [children, setChildren] = useState<User[]>([]);
  const [selectedChild, setSelectedChild] = useState<string | null>(null);
  const [childTokens, setChildTokens] = useState<Token[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load children when wallet is connected
  useEffect(() => {
    if (isConnected && address) {
      loadChildren();
    }
  }, [isConnected, address]);

  // Load children for the parent
  const loadChildren = async () => {
    setIsLoading(true);
    try {
      // Using our mock parent ID from the dummy database
      const parentId = 'user:parent123';
      const childrenData = await getParentChildren(parentId);
      setChildren(childrenData);
    } catch (error) {
      console.error('Error loading children:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load tokens for a selected child
  const loadChildTokens = async (childId: string) => {
    setIsLoading(true);
    setSelectedChild(childId);
    try {
      const tokens = await getUserTokens(childId);
      setChildTokens(tokens);
    } catch (error) {
      console.error('Error loading child tokens:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Parent Dashboard</h2>
        <p className="mb-4">Connect your wallet to view your children's tokens.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Parent Dashboard</h2>
      
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h3 className="text-lg font-semibold mb-2">Your Children</h3>
          
          {children.length === 0 ? (
            <p>No children found. Add a child to get started.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {children.map((child) => (
                <div 
                  key={child.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${selectedChild === child.id ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'}`}
                  onClick={() => loadChildTokens(child.id)}
                >
                  <h4 className="font-medium">{child.name || child.email}</h4>
                </div>
              ))}
            </div>
          )}
          
          {selectedChild && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Tokens</h3>
              
              {childTokens.length === 0 ? (
                <p>No tokens found for this child.</p>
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
                      {childTokens.map((token) => (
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