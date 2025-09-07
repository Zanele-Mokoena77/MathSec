# MathSec

A fun, 30-second math challenge game for primary school children. Kids solve as many math problems as they can in 30 seconds, earn tokens for correct answers, and parents can later view these educational achievement tokens on Base.

This project is built with:

- [MiniKit](https://docs.base.org/builderkits/minikit/overview)
- [OnchainKit](https://www.base.org/builders/onchainkit)
- [Tailwind CSS](https://tailwindcss.com)
- [Next.js](https://nextjs.org/docs)

## Getting Started

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

2. Verify environment variables, these will be set up by the `npx create-onchain --mini` command:

You can regenerate the FARCASTER Account Association environment variables by running `npx create-onchain --manifest` in your project directory.

The environment variables enable the following features:

- Frame metadata - Sets up the Frame Embed that will be shown when you cast your frame
- Account association - Allows users to add your frame to their account, enables notifications
- Redis API keys - Enable Webhooks and background notifications for your application by storing users notification details

```bash
# Shared/OnchainKit variables
NEXT_PUBLIC_ONCHAINKIT_PROJECT_NAME=
NEXT_PUBLIC_URL=
NEXT_PUBLIC_ICON_URL=
NEXT_PUBLIC_ONCHAINKIT_API_KEY=

# Frame metadata
FARCASTER_HEADER=
FARCASTER_PAYLOAD=
FARCASTER_SIGNATURE=
NEXT_PUBLIC_APP_ICON=
NEXT_PUBLIC_APP_SUBTITLE=
NEXT_PUBLIC_APP_DESCRIPTION=
NEXT_PUBLIC_APP_SPLASH_IMAGE=
NEXT_PUBLIC_SPLASH_BACKGROUND_COLOR=
NEXT_PUBLIC_APP_PRIMARY_CATEGORY=
NEXT_PUBLIC_APP_HERO_IMAGE=
NEXT_PUBLIC_APP_TAGLINE=
NEXT_PUBLIC_APP_OG_TITLE=
NEXT_PUBLIC_APP_OG_DESCRIPTION=
NEXT_PUBLIC_APP_OG_IMAGE=

# Redis config
REDIS_URL=
REDIS_TOKEN=
```

3. Start the development server:
```bash
npm run dev
```

## Features

- **Authentication**: Traditional login (email/password, Google)
- **Game Modes**:
  - **Static Difficulty**: Choose Easy/Medium/Hard before starting
  - **Dynamic Difficulty**: Problems get harder as player answers correctly
- **Gameplay**: 30-second timer with math problems displayed one by one
- **Tokens**: Each correct answer mints achievement tokens on Base blockchain
- **Parent Dashboard**: View and manage children's educational tokens

## User Flow

1. **Login/Signup**
   - Traditional authentication (email/password, Google)
   - Parents can connect a Base wallet to view and manage tokens

2. **Game Start**
   - Player chooses a card color (mode):
     - Blue (Static difficulty): Pick Easy/Medium/Hard before starting
     - Red (Dynamic difficulty): Problems get harder as player answers correctly

3. **Gameplay**
   - A 30-second timer starts
   - Math problems are displayed one by one
   - Player enters answers
   - Score = number of correct answers within time

4. **End of Round**
   - Show final score
   - Tokens awarded = number of correct answers
   - Option to replay

## Onchain & Tokens

- Each correct answer mints achievement tokens
- Tokens are stored in the Base wallet
- Parents can view/transfer tokens as educational achievements using OnchainKit

## Testing

Run the test suite with:

```
npm test
```
   - Adjust MiniKit configuration in `providers.tsx`

3. Add your frame to your account:
   - Cast your frame to see it in action
   - Share your frame with others to start building your community

## Learn More

- [MiniKit Documentation](https://docs.base.org/builderkits/minikit/overview)
- [OnchainKit Documentation](https://docs.base.org/builderkits/onchainkit/getting-started)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
