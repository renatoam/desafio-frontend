# YouTube Video Platform

A modern YouTube video browsing and management application built with React, TypeScript, and best frontend development practices.

![React](https://img.shields.io/badge/React-19.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.1-purple.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan.svg)

## Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [YouTube API Setup](#-youtube-api-setup)
- [Installation](#-installation)
- [Configuration](#️-configuration)
- [Running the Project](#-running-the-project)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Architecture & Design Decisions](#-architecture--design-decisions)
- [Performance Optimizations](#-performance-optimizations)
- [Security](#-security)

---

## Features

### Core Requirements

- **Video Search**: Advanced search with debounce and filters
- **Home Page**: Trending videos and categories
- **State Management**: Zustand + React Query
- **Search History**: Local persistence with 20 items limit

### Extra Features

- **OAuth2 Authentication**: Login with Google/YouTube
- **Video Upload**: Complete upload with progress bar
- **Dark Mode**: Automatic system theme support
- **Error Boundaries**: Robust error handling
- **Responsive Design**: Mobile-first, fully responsive

---

## Tech Stack

### Core

- **React 19.1** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7.1** - Fast build tool
- **React Router v7** - Routing

### State Management

- **Zustand 5.0** - Simple and efficient state management
- **TanStack Query 5.90** - Server state and cache

### Styling

- **Tailwind CSS 3.4** - Utility-first CSS
- **Responsive Design** - Mobile-first approach

### Code Quality

- **ESLint** - Linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **TypeScript Strict Mode** - Rigorous type checking

### API

- **Axios** - HTTP client
- **YouTube Data API v3** - YouTube integration

---

## Prerequisites

- **Node.js** 22+ (recommended)
- **npm** or **yarn**
- [Google Cloud Console](https://console.cloud.google.com/) account

---

## YouTube API Setup

### 1. Create Project on Google Cloud

1. Access [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note the **Project ID**

### 2. Enable YouTube Data API v3

1. Go to **APIs & Services** > **Library**
2. Search for "YouTube Data API v3"
3. Click **Enable**

### 3. Create Credentials

#### API Key (Required)

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **API Key**
3. Copy the generated API Key
4. (Optional) Configure security restrictions

#### OAuth 2.0 Client ID (For authentication and upload)

1. Go to **APIs & Services** > **OAuth consent screen**
2. Configure consent screen:
   - User Type: **External**
   - App name: **YouTube App** (or any name)
   - User support email: your email
   - Developer contact: your email
3. Add required scopes:
   - `https://www.googleapis.com/auth/youtube.readonly`
   - `https://www.googleapis.com/auth/youtube.upload`
4. Go to **Credentials** > **Create Credentials** > **OAuth client ID**
5. Configure:
   - Application type: **Web application**
   - Name: **YouTube App Client**
   - Authorized redirect URIs: `http://localhost:5173/auth/callback`
6. Copy the **Client ID** and **Client Secret**

---

## Installation

```bash
# Clone the repository
git clone git@github.com:renatoam/desafio-frontend.git
cd desafio-frontend-yt

# Install dependencies
npm install
```

---

## Configuration

### 1. Set Up Environment Variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

### 2. Fill in Your Credentials

Edit the `.env` file with your credentials:

```env
# YouTube Data API v3
VITE_YOUTUBE_API_KEY=your_api_key_here
VITE_YOUTUBE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
VITE_YOUTUBE_CLIENT_SECRET=your_client_secret_here

# OAuth2 Configuration
VITE_OAUTH_REDIRECT_URI=http://localhost:5173/auth/callback
VITE_OAUTH_SCOPES=https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/youtube.upload
```

**Important**: Never commit the `.env` file to Git!

---

## Running the Project

### Development Mode

```bash
npm run dev
```

Access: http://localhost:5173

### Production Build

```bash
# Generate build
npm run build

# Preview build
npm run preview
```

---

## Project Structure

```
src/
├── api/                      # API layer
│   └── youtube/
│       ├── client.ts         # Configured HTTP client
│       ├── auth.ts           # Authentication functions
│       ├── search.ts         # Search functions
│       ├── videos.ts         # Video operations
│       ├── upload.ts         # Video upload
│       └── index.ts          # Centralized exports
│
├── components/               # Reusable components
│   ├── ui/                   # Base components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Spinner.tsx
│   │   ├── Card.tsx
│   │   └── ErrorBoundary.tsx
│   ├── layout/               # Layout components
│   │   ├── Header.tsx
│   │   └── Layout.tsx
│   ├── video/                # Video components
│   │   ├── VideoCard.tsx
│   │   ├── VideoGrid.tsx
│   │   └── VideoPlayer.tsx
│   └── search/               # Search components
│       ├── SearchBar.tsx
│       └── SearchHistory.tsx
│
├── features/                 # Features/Pages
│   ├── home/
│   │   └── HomePage.tsx
│   ├── search/
│   │   ├── SearchPage.tsx
│   │   └── WatchPage.tsx
│   ├── auth/
│   │   └── AuthCallback.tsx
│   └── upload/
│       └── UploadPage.tsx
│
├── hooks/                    # Custom hooks
│   ├── useYouTubeAPI.ts      # API hooks
│   ├── useSearchHistory.ts   # Search history
│   ├── useAuth.ts            # Authentication
│   └── useDebounce.ts        # Debounce utility
│
├── store/                    # State management (Zustand)
│   ├── authStore.ts          # Authentication state
│   ├── searchStore.ts        # Search state
│   └── videoStore.ts         # Videos state
│
├── utils/                    # Utilities
│   ├── constants.ts          # Application constants
│   ├── localStorage.ts       # localStorage helpers
│   └── formatters.ts         # Formatters (dates, numbers)
│
├── types/                    # TypeScript types
│   └── youtube.d.ts          # YouTube API types
│
├── App.tsx                   # Root component
├── main.tsx                  # Entry point
└── index.css                 # Global styles (Tailwind)
```

---

## Available Scripts

```bash
# Development
npm run dev              # Start development server

# Build
npm run build            # Generate production build
npm run preview          # Preview production build

# Linting & Formatting
npm run lint             # Check linting issues
npm run lint:fix         # Fix issues automatically
npm run format           # Format code with Prettier
npm run type-check       # Verify TypeScript types

# Git Hooks (automatic)
npm run prepare          # Configure Husky
```

---

## Architecture & Design Decisions

### Layer Separation

```
┌─────────────────────────────────┐
│         Components              │  ← Presentation
├─────────────────────────────────┤
│      Hooks / Features           │  ← Business logic
├─────────────────────────────────┤
│      Store (Zustand)            │  ← Global state
├─────────────────────────────────┤
│      API Layer                  │  ← External communication
└─────────────────────────────────┘
```

**Benefits:**

- Clear separation of concerns
- Easy maintenance and testing
- Code reusability
- Low coupling

### Why Zustand over Redux?

- 10x less boilerplate
- Superior performance
- Native TypeScript support
- Built-in middleware (persist)
- DevTools support
- Easier learning curve

**Code comparison:**

```typescript
// Redux - ~50 lines
const INCREMENT = 'INCREMENT';
const increment = () => ({ type: INCREMENT });
const reducer = (state = 0, action) => { ... };
const store = createStore(reducer);

// Zustand - 5 lines
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }))
}));
```

### TanStack Query for Server State

**Benefits:**

- Automatic and intelligent caching
- Configurable refetch strategies
- Built-in loading/error states
- Automatic garbage collection
- Configurable retry logic

**Example:**

```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['videos', id],
  queryFn: () => getVideoById(id),
  staleTime: 5 * 60 * 1000, // 5 minutes
});
```

### Custom Hooks Pattern

**Benefits:**

- Logic reusability
- Separation of concerns
- Easy testing
- Composition

**Example:**

```typescript
// Hook that abstracts complexity
export const useAuth = () => {
  const { user, tokens } = useAuthStore();
  const initiateLogin = useCallback(() => {
    const authUrl = getAuthorizationUrl();
    window.location.href = authUrl;
  }, []);

  return { user, tokens, login: initiateLogin };
};

// Simple usage in component
function Header() {
  const { user, login } = useAuth();
  return <button onClick={login}>Sign In</button>;
}
```

### Error Boundaries

**Implementation:**

- Global Error Boundary in App
- Friendly fallback UI
- Automatic logging
- Reload/home buttons

**Benefits:**

- Prevents complete application crash
- Improved UX
- Easier debugging

### Type Safety

**TypeScript Strict Mode:**

```json
{
  "strict": true,
  "noImplicitAny": true,
  "strictNullChecks": true
}
```

**Benefits:**

- Fewer bugs in production
- Better autocomplete/IntelliSense
- Safe refactoring
- Automatic documentation

### Data Persistence

**LocalStorage Strategy:**

- Search history (last 20 searches)
- Auth tokens (with Zustand persist)
- User preferences

**Implementation:**

```typescript
// localStorage abstraction
export const storage = {
  get: <T>(key: string): T | null => { ... },
  set: <T>(key: string, value: T): boolean => { ... },
  remove: (key: string): boolean => { ... }
};
```

### API Client Architecture

**Pattern: Factory Function**

```typescript
// Factory that creates configured client
const createYouTubeClient = (accessToken?: string) => {
  const client = axios.create({
    baseURL: YOUTUBE_API_BASE_URL,
    headers: accessToken ? {
      Authorization: `Bearer ${accessToken}`
    } : {}
  });

  // Interceptors for logging and error handling
  client.interceptors.response.use(...);

  return client;
};

// Public client (without auth)
export const youtubeClient = createYouTubeClient();

// Authenticated client (created when needed)
const authClient = createYouTubeClient(token);
```

**Benefits:**

- Centralized configuration
- Code reusability
- Easy mocking for tests
- Shared interceptors

### Responsive Design Strategy

**Mobile-First Approach:**

```css
/* Base (mobile) */
.container {
  width: 100%;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    width: 720px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    width: 960px;
  }
}
```

**Tailwind Breakpoints:**

- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

---

## Performance Optimizations

### 1. Code Splitting

- Lazy loading of routes
- Dynamic imports when needed
- Optimized chunks by Vite

### 2. React Query Cache

```typescript
{
  staleTime: 5 * 60 * 1000,  // 5min cache
  cacheTime: 10 * 60 * 1000,  // 10min garbage collection
  retry: 1                     // 1 retry on error
}
```

### 3. Image Loading

- Native lazy loading (`loading="lazy"`)
- Defined aspect ratio (prevents layout shift)
- Optimized YouTube thumbnails

### 4. Search Debounce

```typescript
const debouncedQuery = useDebounce(query, 500);
```

---

## Security

### 1. Environment Variables

- Credentials in `.env`
- `.env` in `.gitignore`
- Required variables validation

### 2. Token Management

- Automatic refresh
- Revoke on logout
- Secure storage (Zustand persist)

### 3. Input Sanitization

- Form validation
- Type checking
- Error boundaries

---

## Troubleshooting

### Error: "API key not valid"

- Check if API Key is correct in `.env`
- Confirm YouTube Data API v3 is enabled in the project

### Error: "redirect_uri_mismatch"

- Check if redirect URI in `.env` is correct
- Confirm URI is registered in Google Cloud Console

### Videos don't load

- Check your daily quota in Google Cloud Console
- Confirm API Key has correct permissions

---

## Bundle Analysis

### Build Output

```
dist/
├── index.html         0.47 kB
├── assets/
│   ├── index.css     17.98 kB (gzip: 4.04 kB)
│   └── index.js     330.59 kB (gzip: 107.30 kB)
```

### Main Dependencies Weight

- React: ~40 KB
- React Router: ~15 KB
- TanStack Query: ~20 KB
- Zustand: ~3 KB
- Axios: ~15 KB

**Total Bundle (gzipped):** ~107 KB

---

## Future Improvements

### Performance

- [ ] Service Worker for offline support
- [ ] Image CDN
- [ ] Virtual scrolling for long lists

### Features

- [ ] Comments system
- [ ] Playlists
- [ ] Subscription management
- [ ] Watch history

### Developer Experience

- [ ] Storybook for components
- [ ] Complete Husky commit hooks
- [ ] CI/CD pipeline

### Testing

- [ ] Unit tests (70%+ coverage)
- [ ] Integration tests
- [ ] Critical E2E tests
- [ ] Visual regression tests

---

## Development Notes

### YouTube API Quota

The YouTube API has a daily quota limit. Endpoints that consume the most:

- **search.list**: 100 units per request
- **videos.list**: 1 unit per request
- **videos.insert** (upload): 1600 units

Default daily quota: 10,000 units

### LocalStorage

Search history is limited to 20 items to optimize performance and UX.

### OAuth2

The redirect URI must exactly match what's configured in Google Cloud Console.

---

## License

This project was developed as part of a technical challenge.

---

## References

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TanStack Query](https://tanstack.com/query)
- [Zustand](https://docs.pmnd.rs/zustand)
