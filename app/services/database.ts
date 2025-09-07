// Mock database service using local storage instead of Redis
import { User, GameSession, Token, ParentChild } from '../types/database';

// Mock data
const mockUsers: User[] = [
  {
    id: 'user:parent123',
    email: 'parent@example.com',
    name: 'Parent User',
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
    isParent: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    id: 'user:child1',
    email: 'child1@example.com',
    name: 'Child One',
    isParent: false,
    createdAt: new Date('2023-01-02'),
    updatedAt: new Date('2023-01-02')
  },
  {
    id: 'user:child2',
    email: 'child2@example.com',
    name: 'Child Two',
    isParent: false,
    createdAt: new Date('2023-01-03'),
    updatedAt: new Date('2023-01-03')
  }
];

const mockSessions: GameSession[] = [
  {
    id: 'session:1',
    userId: 'user:child1',
    score: 10,
    difficulty: 'easy',
    gameMode: 'static',
    tokensEarned: 10,
    createdAt: new Date('2023-02-01')
  },
  {
    id: 'session:2',
    userId: 'user:child1',
    score: 15,
    difficulty: 'medium',
    gameMode: 'dynamic',
    tokensEarned: 15,
    createdAt: new Date('2023-02-05')
  },
  {
    id: 'session:3',
    userId: 'user:child2',
    score: 8,
    difficulty: 'easy',
    gameMode: 'static',
    tokensEarned: 8,
    createdAt: new Date('2023-02-10')
  }
];

const mockTokens: Token[] = [
  {
    id: 'token:1',
    userId: 'user:child1',
    gameSessionId: 'session:1',
    tokenId: '1',
    amount: 10,
    isMinted: true,
    createdAt: new Date('2023-02-01'),
    mintedAt: new Date('2023-02-02')
  },
  {
    id: 'token:2',
    userId: 'user:child1',
    gameSessionId: 'session:2',
    amount: 15,
    isMinted: false,
    createdAt: new Date('2023-02-05')
  },
  {
    id: 'token:3',
    userId: 'user:child2',
    gameSessionId: 'session:3',
    amount: 8,
    isMinted: false,
    createdAt: new Date('2023-02-10')
  }
];

const mockParentChild: ParentChild[] = [
  {
    parentId: 'user:parent123',
    childId: 'user:child1',
    createdAt: new Date('2023-01-02')
  },
  {
    parentId: 'user:parent123',
    childId: 'user:child2',
    createdAt: new Date('2023-01-03')
  }
];

// Initialize mock data in local storage if running in browser
function initMockData() {
  if (typeof window !== 'undefined') {
    if (!localStorage.getItem('mathsec_users')) {
      localStorage.setItem('mathsec_users', JSON.stringify(mockUsers));
    }
    if (!localStorage.getItem('mathsec_sessions')) {
      localStorage.setItem('mathsec_sessions', JSON.stringify(mockSessions));
    }
    if (!localStorage.getItem('mathsec_tokens')) {
      localStorage.setItem('mathsec_tokens', JSON.stringify(mockTokens));
    }
    if (!localStorage.getItem('mathsec_parent_child')) {
      localStorage.setItem('mathsec_parent_child', JSON.stringify(mockParentChild));
    }
  }
}

// Helper functions to get and set data
function getUsers(): User[] {
  if (typeof window === 'undefined') return mockUsers;
  initMockData();
  const data = localStorage.getItem('mathsec_users');
  return data ? JSON.parse(data) : [];
}

function getSessions(): GameSession[] {
  if (typeof window === 'undefined') return mockSessions;
  initMockData();
  const data = localStorage.getItem('mathsec_sessions');
  return data ? JSON.parse(data) : [];
}

function getTokens(): Token[] {
  if (typeof window === 'undefined') return mockTokens;
  initMockData();
  const data = localStorage.getItem('mathsec_tokens');
  return data ? JSON.parse(data) : [];
}

function getParentChildRelationships(): ParentChild[] {
  if (typeof window === 'undefined') return mockParentChild;
  initMockData();
  const data = localStorage.getItem('mathsec_parent_child');
  return data ? JSON.parse(data) : [];
}

function saveUsers(users: User[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mathsec_users', JSON.stringify(users));
  }
}

function saveSessions(sessions: GameSession[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mathsec_sessions', JSON.stringify(sessions));
  }
}

function saveTokens(tokens: Token[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mathsec_tokens', JSON.stringify(tokens));
  }
}

function saveParentChildRelationships(relationships: ParentChild[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mathsec_parent_child', JSON.stringify(relationships));
  }
}

// User functions
export async function createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
  const id = `user:${Date.now()}`;
  const now = new Date();
  
  const newUser: User = {
    id,
    ...user,
    createdAt: now,
    updatedAt: now,
  };
  
  const users = getUsers();
  users.push(newUser);
  saveUsers(users);
  
  return newUser;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const users = getUsers();
  const user = users.find(u => u.email === email);
  return user || null;
}

export async function updateUserWallet(userId: string, walletAddress: string): Promise<User | null> {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return null;
  
  const updatedUser: User = {
    ...users[userIndex],
    walletAddress,
    updatedAt: new Date(),
  };
  
  users[userIndex] = updatedUser;
  saveUsers(users);
  
  return updatedUser;
}

// Game session functions
export async function createGameSession(session: Omit<GameSession, 'id' | 'createdAt'>): Promise<GameSession> {
  const id = `session:${Date.now()}`;
  const now = new Date();
  
  const newSession: GameSession = {
    id,
    ...session,
    createdAt: now,
  };
  
  const sessions = getSessions();
  sessions.push(newSession);
  saveSessions(sessions);
  
  return newSession;
}

export async function getUserSessions(userId: string): Promise<GameSession[]> {
  const sessions = getSessions();
  return sessions.filter(session => session.userId === userId);
}

// Token functions
export async function createToken(token: Omit<Token, 'id' | 'createdAt'>): Promise<Token> {
  const id = `token:${Date.now()}`;
  const now = new Date();
  
  const newToken: Token = {
    id,
    ...token,
    createdAt: now,
  };
  
  const tokens = getTokens();
  tokens.push(newToken);
  saveTokens(tokens);
  
  return newToken;
}

export async function getUserTokens(userId: string): Promise<Token[]> {
  const tokens = getTokens();
  return tokens.filter(token => token.userId === userId);
}

export async function updateTokenMinted(tokenId: string, onChainTokenId: string): Promise<Token | null> {
  const tokens = getTokens();
  const tokenIndex = tokens.findIndex(t => t.id === tokenId);
  
  if (tokenIndex === -1) return null;
  
  const updatedToken: Token = {
    ...tokens[tokenIndex],
    tokenId: onChainTokenId,
    isMinted: true,
    mintedAt: new Date(),
  };
  
  tokens[tokenIndex] = updatedToken;
  saveTokens(tokens);
  
  return updatedToken;
}

// Parent-child relationship functions
export async function addChildToParent(parentId: string, childId: string): Promise<ParentChild> {
  const relationship: ParentChild = {
    parentId,
    childId,
    createdAt: new Date(),
  };
  
  const relationships = getParentChildRelationships();
  relationships.push(relationship);
  saveParentChildRelationships(relationships);
  
  return relationship;
}

export async function getParentChildren(parentId: string): Promise<User[]> {
  const relationships = getParentChildRelationships();
  const childIds = relationships
    .filter(rel => rel.parentId === parentId)
    .map(rel => rel.childId);
  
  const users = getUsers();
  return users.filter(user => childIds.includes(user.id));
}

// Initialize mock data
initMockData();