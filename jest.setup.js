// Import Jest DOM extensions
import '@testing-library/jest-dom';

// Mock the next/router
jest.mock('next/router', () => require('next-router-mock'));

// Mock the next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
    };
  },
  usePathname() {
    return '/';
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock for OnchainKit
jest.mock('@coinbase/onchainkit', () => ({
  useMiniKit: () => ({
    setFrameReady: jest.fn(),
    isFrameReady: true,
    context: {},
  }),
  useAddFrame: () => jest.fn(),
}));

// Mock for wagmi
jest.mock('wagmi', () => ({
  useAccount: () => ({
    address: '0x123',
    isConnected: true,
  }),
}));

// Setup global fetch mock
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({}),
    ok: true,
  })
);