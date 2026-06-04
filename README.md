# GitHub Workflow Installer Portal

A web application that replicates Claude Code's `/install-github-app` CLI experience, allowing users to automatically install GitHub workflows without terminal access.

## Project Structure

Two independent projects that can be developed and deployed separately:

```
cr-claude/
├── packages/
│   ├── backend/          # Node.js + Express API
│   └── frontend/         # React + Vite SPA
├── docker-compose.yml    # Production deployment
├── docker-compose.dev.yml # Development deployment
└── README.md            # This file
```

## Getting Started

### Backend

```bash
cd packages/backend

pnpm install
pnpm build
pnpm dev        # Development server on port 3001
pnpm start      # Production server
```

See [packages/backend/README.md](packages/backend/README.md) for details.

### Frontend

```bash
cd packages/frontend

pnpm install
pnpm build
pnpm dev        # Development server on port 5173
pnpm preview    # Preview production build
```

See [packages/frontend/README.md](packages/frontend/README.md) for details.

## Environment Setup

Create a `.env` file in the project root:

```env
# GitHub OAuth App
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_REDIRECT_URI=http://localhost:3001/auth/github/callback

# JWT & Encryption
JWT_SECRET=your_jwt_secret_min_32_chars
ENCRYPTION_KEY=your_32_byte_hex_encryption_key

# Server
PORT=3001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Generate Encryption Key

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### GitHub OAuth Setup

1. Go to `https://github.com/settings/developers` → OAuth Apps
2. Create a new OAuth App:
   - **Application name**: `GitHub Workflow Installer`
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:3001/auth/github/callback`
3. Copy **Client ID** and **Client Secret** to `.env`

## Current Progress

### ✅ Phase 1 — Project Structure
- Backend: Express + TypeScript
- Frontend: React + Vite + TailwindCSS
- Docker Compose (dev & production)
- Environment validation

### ✅ Phase 2 — GitHub OAuth + JWT
- GitHub OAuth flow
- AES-256-GCM token encryption
- JWT-based sessions (HTTP-only cookies)
- Auth middleware
- Login & callback pages
- Protected route wrapper
- CORS enabled

### ✅ Phase 3 — Repository Listing
- GitHub API integration (Octokit)
- List user repositories
- Repository selection UI (Step 1)
- Search & filter repositories

### ✅ Phase 4 — Template Engine
- Handlebars template system for workflows
- Workflow generation:
  - `mention.yml` — @claude mention responder
  - `code_review.yml` — Automated PR code review
  - `playwright.json` — Browser testing MCP (optional)
- Template validation (YAML/JSON)
- MCP configuration generation
- Workflow permissions generation

### ✅ Phase 5 — Multi-Step Wizard
- **Step 1**: Repository selection
- **Step 2**: Workflow selection + optional MCPs
- **Step 3**: Custom instructions for Claude
- **Step 4**: Review & Install button
- Form validation per step
- Progress indicator (4 steps)
- SessionStorage persistence (ready for Phase 6)

## Workflow Files Generated

When installed, creates:
```
.github/
├── workflows/
│   ├── mention.yml          # Responds to @claude mentions
│   └── code_review.yml      # Automated code reviews
└── mcp/ (optional)
    └── config.json          # MCP server configuration
```

## Next Phases

### Phase 6 — GitHub Workflow Creation
- Create branch on target repository
- Commit workflow files via GitHub API
- Open Pull Request automatically
- Job progress tracking
- Installation status display

### Phase 7 — Production Hardening
- Docker image optimization
- Security headers enhancement
- Rate limiting tuning
- Input validation expansion
- Error handling & logging

## Wizard Flow

**4-Step Installation:**

1. **Select Repositories** — Choose which repos to install to
2. **Select Workflows** — Pick workflows + optional MCPs
3. **Custom Instructions** — Add project context for Claude
4. **Review & Install** — Confirm settings and create PR

Target installation time: **< 2 minutes, 4 clicks**

## Architecture

### Backend
- **Auth**: GitHub OAuth + JWT sessions
- **Crypto**: AES-256-GCM token encryption
- **API**: Express REST endpoints
- **Workflows**: Handlebars template rendering + validation
- **GitHub**: Octokit client for repository operations
- **Templates**: Cached, validated at startup

### Frontend
- **SPA**: React with client-side routing
- **Styling**: TailwindCSS
- **Data**: React Query + Axios
- **State**: In-memory (ready for Zustand in Phase 6)
- **Validation**: Zod schemas

### Database
- None (stateless JWT sessions)

## Running with Docker

### Development

```bash
docker-compose -f docker-compose.dev.yml up
```

- Backend: http://localhost:3001
- Frontend: http://localhost:5173

### Production

```bash
docker-compose up
```

- Frontend: http://localhost
- Backend: http://localhost:3001

## Security

- ✅ AES-256-GCM token encryption
- ✅ HTTP-only secure cookies
- ✅ CSRF protection (SameSite=Lax)
- ✅ CORS configured
- ✅ Rate limiting on auth endpoints (production only)
- ✅ Input validation with Zod
- ✅ Path parameter validation (regex)
- ✅ Template injection prevention (sanitization)
- ✅ Helmet security headers
- ✅ No secrets in .env.example

## Development Tips

- Each project manages its own dependencies
- Backend and frontend can be deployed independently
- Use `.env` file at root (shared between both)
- Backend dev server auto-reloads on file changes (`ts-node-dev`)
- Frontend dev server uses Vite hot module replacement
- Templates are cached at startup (validated for errors)
- JWTs expire after 30 days (configurable)

## Tech Stack

**Backend**
- Express.js
- TypeScript
- Octokit (GitHub API)
- Handlebars (templates)
- JWT (sessions)
- AES-256-GCM (encryption)

**Frontend**
- React 18
- TypeScript
- Vite
- TailwindCSS
- React Query
- Axios

## Troubleshooting

**Backend won't start?**
- Check `.env` has `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`
- Verify `JWT_SECRET` is >= 32 characters
- Verify `ENCRYPTION_KEY` is 64 hex characters (32 bytes)
- Templates must exist in `src/templates/`

**Frontend won't load?**
- Make sure backend is running on port 3001
- Check browser console for CORS errors
- Verify `FRONTEND_URL` is correct in `.env`

**OAuth not working?**
- Verify GitHub OAuth App settings match `.env`
- Check `GITHUB_REDIRECT_URI` is registered in GitHub settings
- Ensure cookies are enabled in browser

**Repositories not loading?**
- Verify GitHub OAuth token has `repo` scope
- Check network tab for API errors
- Ensure backend is accessible from frontend

## License

MIT
