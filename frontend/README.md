# GitHub Workflow Installer — Frontend

React + Vite single-page application. User interface for GitHub workflow installation.

## Quick Start

```bash
cd packages/frontend

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The app will be available at `http://localhost:5173`.

## Development

During development, the app proxies API calls to `http://localhost:3001`. Make sure the backend is running!

## Environment Variables

The app reads `VITE_API_BASE_URL` from environment variables. By default it uses `http://localhost:3001`.

To override:
```bash
VITE_API_BASE_URL=https://api.example.com pnpm dev
```

## API Client

The app uses Axios for API calls. The client is configured in `src/api/client.ts` with:
- Base URL: `http://localhost:3001` (or `VITE_API_BASE_URL`)
- Credentials: enabled (for cookies)

## Authentication Flow

1. User clicks "Connect GitHub" on login page
2. Redirects to `GET /api/auth/github`
3. GitHub redirects back to `GET /api/auth/github/callback`
4. Backend sets JWT cookie
5. App redirects to wizard

## Project Structure

```
src/
├── main.tsx                     # React entry point
├── App.tsx                      # Router + Query client
├── index.css                    # Tailwind CSS
├── types.ts                     # TypeScript types
├── api/
│   ├── client.ts                # Axios instance
│   └── auth.ts                  # Auth API calls
├── hooks/
│   └── useAuth.ts               # Auth React Query hooks
├── store/
│   └── wizardStore.ts           # Zustand (Phase 5)
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   └── StatusBadge.tsx
│   └── layout/
│       ├── ProtectedRoute.tsx
│       └── WizardShell.tsx      # (Phase 5)
└── pages/
    ├── LoginPage.tsx
    ├── CallbackPage.tsx
    └── wizard/                  # (Phase 5)
        ├── WizardPage.tsx
        ├── Step1_RepoSelect.tsx
        ├── Step2_ProjectConfig.tsx
        ├── Step3_WorkflowSelect.tsx
        ├── Step4_CustomInstructions.tsx
        └── Step5_Summary.tsx
```

## Build

Production build creates optimized files in `dist/`:

```bash
pnpm build
```

## Docker

Build the Docker image:
```bash
docker build -t cr-claude-frontend .
```

Run the container:
```bash
docker run -p 80:80 cr-claude-frontend
```

The app will be available at `http://localhost`.

## Type Safety

Run type checking without building:
```bash
pnpm type-check
```

## Technologies

- **React 18** — UI library
- **Vite** — Build tool
- **TypeScript** — Type safety
- **TailwindCSS** — Styling
- **React Query** — Data fetching & caching
- **Axios** — HTTP client
- **Zustand** — State management (Phase 5)
