# GitHub Workflow Installer — Backend API

Node.js + Express API server. Handles GitHub OAuth, repository management, and workflow generation.

## Quick Start

```bash
cd packages/backend

# Install dependencies
pnpm install

# Build TypeScript
pnpm build

# Run development server
pnpm dev

# Run production server
pnpm start
```

The API will be available at `http://localhost:3001`.

## Environment Variables

Create a `.env` file in this directory (or use the root `.env`):

```env
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_REDIRECT_URI=http://localhost:3001/auth/github/callback

JWT_SECRET=your_jwt_secret_min_32_chars
ENCRYPTION_KEY=your_32_byte_hex_encryption_key

PORT=3001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## API Endpoints

### Authentication
- `GET /api/auth/github` — Initiate GitHub OAuth
- `GET /api/auth/github/callback` — GitHub OAuth callback
- `GET /api/auth/me` — Get current user
- `POST /api/auth/logout` — Logout

### Repositories
- `GET /api/repositories` — List user repositories
- `GET /api/repositories/:owner/:repo` — Get repository details

### Installations
- `POST /api/installations` — Create workflow installation
- `GET /api/installations/:id/jobs` — Get installation job status

## Project Structure

```
src/
├── config.ts                    # Environment validation
├── app.ts                       # Express app factory
├── index.ts                     # Server entry point
├── types.ts                     # TypeScript types
├── middleware/
│   └── auth.ts                  # JWT authentication
└── modules/
    ├── auth/
    │   ├── auth.router.ts
    │   ├── auth.service.ts
    │   └── crypto.ts
    ├── repositories/
    │   ├── repositories.router.ts
    │   └── repositories.service.ts
    ├── templates/
    │   ├── templates.service.ts
    │   └── templateValidator.ts
    ├── workflow/
    │   ├── workflow.service.ts
    │   ├── permissions.service.ts
    │   └── mcpConfig.service.ts
    ├── github/
    │   ├── github.client.ts
    │   └── github.service.ts
    └── installations/
        ├── installations.router.ts
        └── installations.service.ts
```

## Development

Watch TypeScript compilation:
```bash
pnpm build --watch
```

Restart on file changes:
```bash
pnpm dev
```

## Docker

Build the Docker image:
```bash
docker build -t cr-claude-backend .
```

Run the container:
```bash
docker run -p 3001:3001 --env-file .env cr-claude-backend
```

## Type Safety

Run type checking without building:
```bash
pnpm type-check
```
