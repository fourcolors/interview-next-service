# Interview Next Service

A Next.js 15 application that enables AI-driven audio interviews using LiveKit. Interviewers can compose questions via a prompt builder, then conduct live interviews where an AI agent uses those prompts.

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm (this project uses pnpm)

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment template
cp env.example .env

# Add your LiveKit credentials to .env
LIVEKIT_URL=wss://your-livekit-server.com
LIVEKIT_API_KEY=your-api-key
LIVEKIT_API_SECRET=your-api-secret
NEXT_PUBLIC_LIVEKIT_URL=wss://your-livekit-server.com
```

### Development Commands

```bash
pnpm dev          # Run development server (localhost:3000)
pnpm build        # Build for production
pnpm start        # Run production server
pnpm test         # Run tests
pnpm test:watch   # Run tests in watch mode
pnpm lint         # Lint code
```

## Architecture

### Application Flow

```
Home → Prompt Builder → Save → Call Room → AI Interview
```

1. User visits home page
2. Navigates to `/questionnaire-prompt-builder` to compose questions
3. Saves prompt to storage
4. Opens `/call` in new tab to start interview
5. LiveKit connects browser and AI agent
6. Agent fetches prompt from API and conducts interview

### Directory Structure

```
src/
├── app/
│   ├── api/
│   │   ├── token/                        # LiveKit token generation
│   │   └── questionnaire-prompt-builder/ # Prompt CRUD
│   ├── questionnaire-prompt-builder/     # Prompt builder UI
│   ├── call/                             # LiveKit room interface
│   └── page.tsx                          # Landing page
├── components/ui/                         # shadcn/ui components
├── hooks/
│   └── useRoom.ts                        # LiveKit connection hook
└── lib/
    ├── constants.ts                      # App constants
    ├── env.ts                            # Server env validation
    ├── storage.ts                        # In-memory storage
    └── urls.ts                           # URL builders
```

### Key Components

**Prompt Builder** (`/questionnaire-prompt-builder`)
- Server component fetches initial prompt
- Client component handles user input and saves
- Server actions provide type-safe API calls

**Call Room** (`/call`)
- Custom `useRoom` hook manages LiveKit connection
- Fetches token from API endpoint
- Renders LiveKit video/audio UI

**Storage** (`lib/storage.ts`)
- In-memory array storage
- Default prompt included
- Data resets on server restart

## API Endpoints

### GET `/api/questionnaire-prompt-builder`

Returns the most recent prompt.

**Response** (200):
```json
{
  "prompt": "You are conducting a product discovery interview..."
}
```

### POST `/api/questionnaire-prompt-builder`

Creates a new prompt.

**Request**:
```json
{
  "id": "prompt-1234567890",
  "prompt": "You are conducting a product discovery interview..."
}
```

**Response** (201):
```json
{
  "id": "prompt-1234567890",
  "prompt": "You are conducting a product discovery interview...",
  "createdAt": "2025-01-08T12:00:00.000Z"
}
```

### GET `/api/token`

Generates a LiveKit access token.

**Query Parameters**:
- `room` (required)
- `username` (required)

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Testing

```bash
pnpm test         # Run all tests
pnpm test:watch   # Watch mode
```

Tests are colocated with source files (`.test.ts` extensions).

**Coverage**:
- ✅ Token API (happy path, validation, errors)
- ✅ Prompt API (CRUD, validation, integration)
- ⏳ UI components (future)

## Implementation Decisions

### In-Memory Storage
- **Why**: Fastest path to working MVP, no database setup
- **Trade-off**: Data lost on restart, not production-ready
- **Migration**: Can swap to database without changing API contracts

### Server Actions vs API Routes
- **Server Actions**: Internal mutations (UI → backend)
- **API Routes**: External consumption (AI agent)
- **Benefit**: Type-safe mutations with less boilerplate

### Force Dynamic Rendering
- Prompt builder uses `dynamic = 'force-dynamic'`
- Ensures fresh data on every page load
- Prevents stale cached data

### Constants-First
- All hardcoded values in `lib/constants.ts`
- Type-safe with `as const`
- Single source of truth

## Known Issues & Debugging

### OpenAI Rate Limiting

**Problem**: Free tier has strict rate limits (~3 requests/minute)

**Symptoms**:
- Agent connects but doesn't respond
- 429 errors in agent logs

**Solution**:
- Wait 1-2 minutes between tests
- Check OpenAI dashboard for quota
- Consider upgrading API tier

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for more details.

## Related Projects

- [Interview AI Agent](https://github.com/corner3-ai/interview-strella-agent) - AI agent that conducts interviews

---

## Assignment Completion

### Requirements Checklist

- [x] `/questionnaire-prompt-builder` - UI for entering/editing prompts
- [x] `GET /api/questionnaire-prompt-builder` - Returns `{ prompt: string }`
- [x] `POST /api/questionnaire-prompt-builder` - Saves prompts
- [x] `/call` - LiveKit room for conducting interviews
- [x] LiveKit integration with token generation
- [x] AI agent integration
- [x] Persistence (in-memory storage)
- [x] Tests for API routes
- [x] Documentation
- [x] TypeScript with type safety
- [x] Error handling and validation
- [x] Modern UI with responsive design

### Time Spent

**Total**: ~6-7 hours

**Breakdown**:
- Setup & routing: 30 min
- Prompt builder UI: 1 hour
- API routes & storage: 1 hour
- LiveKit integration: 1.5 hours
- OpenAI rate limit debugging: 3 hours
- Testing & docs: 1 hour
- UI polish: 30 min

### Trade-offs

**Storage**:
- In-memory array (not persistent)
- No database
- Migration path documented

**Testing**:
- API routes fully tested
- UI components not tested

**Features**:
- Single prompt only (no versioning)
- No authentication
- No multi-room support

**Production**:
- ✅ Environment validation
- ✅ Error handling
- ✅ Logging
- ⏳ Security headers
- ⏳ Rate limiting

### Approach

Built incrementally with each step fully functional before moving forward:

1. Foundation → Basic Next.js routing
2. Prompt Builder → UI and state management
3. Storage → In-memory persistence
4. LiveKit → Real-time audio/video
5. Testing → API validation
6. Polish → UX improvements

This approach kept the app always in a working state and made debugging easier.

## Tech Stack

- [Next.js 15](https://nextjs.org/) - App Router
- [LiveKit](https://livekit.io/) - Real-time audio/video
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [TailwindCSS v4](https://tailwindcss.com/) - Styling
- [Vitest](https://vitest.dev/) - Testing
