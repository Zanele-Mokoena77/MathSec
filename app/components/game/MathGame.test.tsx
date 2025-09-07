// import { render, screen, fireEvent, waitFor } from '@testing-library/react';
// import { MathGame } from './MathGame';
// import '@testing-library/jest-dom';

// // Jest is automatically available in the test environment
// // No need to import it explicitly

// // Mock the AuthForm component to simulate authentication
// import { jest } from '@jest/globals';
// jest.mock('../auth/AuthForm', () => ({
//   AuthForm: ({ onSuccess }: { onSuccess: () => void }) => (
//     <button data-testid="mock-auth-button" onClick={onSuccess}>
//       Mock Auth Button
//     </button>
//   )
// }));

// // Mock the token service
// // jest is already globally available in test files

// jest.mock('../../services/tokenService', () => ({
//   mintTokens: jest.fn().mockResolvedValue({
//     id: 'token:123' as string,
//     userId: 'user:123',
//     gameSessionId: 'session:123',
//     amount: 10,
//     isMinted: false,
//     createdAt: new Date()
//   }),
//   useMintTokens: () => ({
//     mint: jest.fn().mockResolvedValue(undefined),
//     isLoading: false,
//     isSuccess: false,
//     isError: false
//   })
// }));

// // Mock the database service
// jest.mock('../../services/database', () => ({
//   saveGameSession: jest.fn().mockResolvedValue({ id: 'test-session-id' })
// }));

// describe('MathGame Component', () => {
//   test('renders the authentication form when not authenticated', () => {
//     render(<MathGame />);
    
//     // Check if the game title is displayed
//     expect(screen.getByText(/MathSec Challenge/i)).toBeInTheDocument();
    
//     // Check if authentication message is displayed
//     expect(screen.getByText(/Sign in to start playing!/i)).toBeInTheDocument();
    
//     // Check if mock auth button is displayed
//     expect(screen.getByTestId('mock-auth-button')).toBeInTheDocument();
//   });
  
//   test('renders the game interface after authentication', () => {
//     render(<MathGame />);
    
//     // Authenticate by clicking the mock auth button
//     fireEvent.click(screen.getByTestId('mock-auth-button'));
    
//     // Check if the game title is displayed
//     expect(screen.getByText(/MathSec Challenge/i)).toBeInTheDocument();
    
//     // Check if game mode selection is displayed
//     expect(screen.getByText(/Choose Game Mode:/i)).toBeInTheDocument();
//     expect(screen.getByText(/Static/i)).toBeInTheDocument();
//     expect(screen.getByText(/Dynamic/i)).toBeInTheDocument();
//   });
  
//   test('starts the game when a mode is selected', async () => {
//     render(<MathGame />);
    
//     // Authenticate first
//     fireEvent.click(screen.getByTestId('mock-auth-button'));
    
//     // Select static difficulty mode
//     fireEvent.click(screen.getByText(/Static/i));
    
//     // Select easy difficulty
//     fireEvent.click(screen.getByText(/Easy/i));
    
//     // Start the game
//     fireEvent.click(screen.getByText(/Start Game/i));
    
//     // Check if the timer is displayed
//     await waitFor(() => {
//       expect(screen.getByText(/30/i)).toBeInTheDocument();
//     });
    
//     // Check if a math problem is displayed
//     await waitFor(() => {
//       expect(screen.getByTestId('problem-display')).toBeInTheDocument();
//     });
//   });
  
//   test('handles user input and submission', async () => {
//     render(<MathGame />);
    
//     // Authenticate first
//     fireEvent.click(screen.getByTestId('mock-auth-button'));
    
//     // Select static difficulty mode and start game
//     fireEvent.click(screen.getByText(/Static/i));
//     fireEvent.click(screen.getByText(/Easy/i));
//     fireEvent.click(screen.getByText(/Start Game/i));
    
//     // Wait for the game to start
//     await waitFor(() => {
//       expect(screen.getByTestId('problem-display')).toBeInTheDocument();
//     });
    
//     // Enter an answer
//     const input = screen.getByPlaceholderText(/Enter your answer/i);
//     fireEvent.change(input, { target: { value: '10' } });
    
//     // Submit the answer
//     fireEvent.click(screen.getByText(/Submit/i));
    
//     // Check if a new problem is displayed
//     await waitFor(() => {
//       expect(input).toHaveValue('');
//     });
//   });
  
//   it('shows game over screen when timer ends', async () => {
//     jest.useFakeTimers();
//     render(<MathGame />);
    
//     // Authenticate first
//     fireEvent.click(screen.getByTestId('mock-auth-button'));
    
//     // Select static difficulty mode and start game
//     fireEvent.click(screen.getByText(/Static/i));
//     fireEvent.click(screen.getByText(/Easy/i));
//     fireEvent.click(screen.getByText(/Start Game/i));
    
//     // Fast forward 30 seconds
//     jest.advanceTimersByTime(30000);
    
//     // Check if game over screen is displayed
//     await waitFor(() => {
//       expect(screen.getByText(/Game Over/i)).toBeInTheDocument();
//       expect(screen.getByText(/Your Score/i)).toBeInTheDocument();
//     });
    
//     jest.useRealTimers();
//   });
// });