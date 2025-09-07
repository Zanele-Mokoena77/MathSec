import {
  createUser,
  getUserByEmail,
  getUserSessions,
  getUserTokens,
  getParentChildren
} from '../app/services/database';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: jest.fn(key => store[key]),
    setItem: jest.fn((key, value) => {
      store[key] = value.toString();
    }),
    clear: jest.fn(() => {
      store = {};
    })
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('Mock Database Service', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllMocks();
  });

  test('createUser should create a new user', async () => {
    const userData = {
      email: 'test@example.com',
      name: 'Test User',
      isParent: true
    };

    const user = await createUser(userData);
    
    expect(user).toHaveProperty('id');
    expect(user.email).toBe(userData.email);
    expect(user.name).toBe(userData.name);
    expect(user.isParent).toBe(userData.isParent);
    expect(user).toHaveProperty('createdAt');
    expect(user).toHaveProperty('updatedAt');
  });

  test('getUserByEmail should return a user by email', async () => {
    // Create a test user first
    await createUser({
      email: 'find@example.com',
      name: 'Find Me',
      isParent: false
    });

    const user = await getUserByEmail('find@example.com');
    
    expect(user).not.toBeNull();
    expect(user?.email).toBe('find@example.com');
    expect(user?.name).toBe('Find Me');
  });

  test('getParentChildren should return children for a parent', async () => {
    // The mock data already has parent-child relationships
    const children = await getParentChildren('user:parent123');
    
    expect(children.length).toBeGreaterThan(0);
    expect(children[0].isParent).toBe(false);
  });

  test('getUserSessions should return sessions for a user', async () => {
    // The mock data already has sessions for user:child1
    const sessions = await getUserSessions('user:child1');
    
    expect(sessions.length).toBeGreaterThan(0);
    expect(sessions[0].userId).toBe('user:child1');
  });

  test('getUserTokens should return tokens for a user', async () => {
    // The mock data already has tokens for user:child1
    const tokens = await getUserTokens('user:child1');
    
    expect(tokens.length).toBeGreaterThan(0);
    expect(tokens[0].userId).toBe('user:child1');
  });
});