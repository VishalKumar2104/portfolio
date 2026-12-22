# Deployment Guide (Vercel + GitHub Actions)

This repository is a **Next.js 16** (`16.4.6`) + **React 19** + **TypeScript** portfolio using **pnpm** (`pnpm-lock.yaml`).

Deployment settings are defined in [`vercel.json`](./vercel.json):

- **Framework**: `nextjs`
- **Install Command**: `pnpm install --frozen-lockfile`
- **Build Command**: `pnpm run build`
- **Headers**: Baseline security headers on all routes plus cache headers for `/videos/*` static assets (without altering Next.js default `/_next/*` caching).

---

## Prerequisites

- **Node.js** `24.x` LTS (matches CI; `pnpm` `11.x` requires Node.js `22+`)
- **pnpm** `11.x` (enabled via `corepack enable` or installed globally; matches CI)
- A [Vercel](https://vercel.com) account
- Repository push/admin access on GitHub (for automated CI/CD)

### Optional Environment Variables

No secret environment variables are required to build or run this portfolio. See [`.env.example`](./.env.example) for documented optional variables:

- `NEXT_PUBLIC_SITE_URL` — Optional canonical URL for your deployed site.
- If you need local overrides, copy `.env.example` to `.env.local` (`.gitignore` ignores `.env*.local` and `.vercel`, while keeping `.env.example` tracked).
- For deployed builds, configure runtime/build variables in **Vercel Dashboard -> Project Settings -> Environment Variables**.

### Verify Locally Before Deploying

```bash
pnpm install --frozen-lockfile
pnpm run lint
pnpm exec tsc --noEmit
pnpm run build
```

To test the GitHub Pages static export locally (`./out`):

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/portfolio pnpm run build
```

---

## Deploy to GitHub Pages (Before Vercel)

This repository includes a dedicated GitHub Actions workflow in [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) to publish a static export to **GitHub Pages** without affecting Vercel builds.

- When `GITHUB_PAGES=true`, [`next.config.js`](./next.config.js) enables `output: "export"`, `trailingSlash: true`, `basePath` (populated from `NEXT_PUBLIC_BASE_PATH` via `actions/configure-pages`, defaulting to `/portfolio`), and a custom static image loader (`./lib/utils.ts`) when a `basePath` is set (or `images: { unoptimized: true }` when `basePath` is empty) so all `<Image>` and media paths resolve cleanly under `/portfolio/`.
- When `GITHUB_PAGES` is unset, Next.js runs in standard mode for Vercel and local development.

### Step-by-Step GitHub Pages Deployment

1. **Push the GitHub Pages workflow and configuration to `main`**:

   ```bash
   git add .github/workflows/deploy-pages.yml next.config.js lib/utils.ts app/about/page.tsx components/ .env.example DEPLOYMENT.md
   git commit -m "chore: configure GitHub Pages static export and workflow"
   git push origin main
   ```

2. **Enable GitHub Pages with GitHub Actions as the source**:
   - Open your GitHub repository (`VishalKumar2104/portfolio`) and go to **Settings -> Pages**.
   - Under **Build and deployment -> Source**, select **GitHub Actions** (not *Deploy from a branch*).

3. **Monitor the workflow**:
   - Open the **Actions** tab and watch **Deploy to GitHub Pages** (`build` -> `deploy`).
   - If you only edited `README.md` or `DEPLOYMENT.md` (which are in `paths-ignore`), or want to re-run manually, click **Actions -> Deploy to GitHub Pages -> Run workflow** (`workflow_dispatch`).

4. **Open your live GitHub Pages site**:
   - Once `deploy` completes, visit:
     `https://vishalkumar2104.github.io/portfolio/`

---

## Option 1: Manual Vercel Deployment

### Method A: Vercel CLI (`vercel` / `vercel --prod`)

1. **Install and sign in to the Vercel CLI**:

   ```bash
   pnpm add -g vercel
   vercel login
   ```

2. **Link this repository to a Vercel project**:

   Run from the repository root (`portfolio-main`):

   ```bash
   vercel link
   ```

   - Select your Vercel scope/team and either link an existing project or create a new one.
   - Confirm **Next.js** as the framework preset (`vercel.json` supplies the install and build commands).
   - This creates `.vercel/project.json` locally (already ignored by `.gitignore`).

3. **(Optional) Add environment variables**:

   ```bash
   vercel env add NEXT_PUBLIC_SITE_URL production
   ```

   Or set them in **Vercel Dashboard -> Project Settings -> Environment Variables**.

4. **Deploy a Preview build**:

   ```bash
   vercel
   ```

   Inspect the generated preview URL to verify animations, 3D starfield, and media assets.

5. **Deploy to Production**:

   ```bash
   vercel --prod
   ```

### Method B: Vercel Git Integration (Dashboard Import)

1. Open [Vercel Dashboard](https://vercel.com/new) and click **Add New... -> Project**.
2. Import the GitHub repository (`VishalKumar2104/portfolio`).
3. Verify the detected settings (automatically loaded from `vercel.json`):
   - **Framework Preset**: `Next.js`
   - **Install Command**: `pnpm install --frozen-lockfile`
   - **Build Command**: `pnpm run build`
4. Add any optional variables (e.g. `NEXT_PUBLIC_SITE_URL`) under **Environment Variables**.
5. Click **Deploy**.

> **Tip:** If you also enable the automated GitHub Actions deployment workflow (Option 2), consider disabling duplicate automatic Git deployments in **Vercel Project Settings -> Git** (or use one deployment method) so pushes to `main` do not trigger redundant builds.

---

## Option 2: Automated GitHub Actions -> Vercel Deployment

The CI/CD pipeline in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs lint, TypeScript type-checking, and production build verification on pushes and pull requests to `main`, and deploys to Vercel when the required repository secrets are configured.

### Step 1: Create a Vercel Access Token (`VERCEL_TOKEN`)

1. Sign in to [Vercel Dashboard](https://vercel.com/account/tokens).
2. Go to **Account Settings -> Tokens**.
3. Click **Create**, give the token a descriptive name (e.g. `github-actions-portfolio`), choose the appropriate scope and expiration, and copy the token immediately.

### Step 2: Get `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` from `.vercel/project.json`

1. From the repository root, link the project if you have not already:

   ```bash
   vercel link
   ```

2. Open `.vercel/project.json`:

   ```json
   {
     "projectId": "prj_xxxxxxxxxxxxxxxxxxxxxxxxxxxx",
     "orgId": "team_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
   }
   ```

3. Map those fields to your secret values:
   - `orgId` -> `VERCEL_ORG_ID`
   - `projectId` -> `VERCEL_PROJECT_ID`

### Step 3: Add GitHub Repository Secrets

1. On GitHub, open your repository and go to **Settings -> Secrets and variables -> Actions**.
2. Under **Repository secrets**, click **New repository secret** and add all three:
   - `VERCEL_TOKEN` — Token from Step 1
   - `VERCEL_ORG_ID` — `orgId` from `.vercel/project.json`
   - `VERCEL_PROJECT_ID` — `projectId` from `.vercel/project.json`

### Step 4: Push to `main` to Deploy

1. Commit and push your changes to `main`:

   ```bash
   git add vercel.json .env.example DEPLOYMENT.md .github/workflows/deploy.yml
   git commit -m "chore: add Vercel deployment config and GitHub Actions workflow"
   git push origin main
   ```

2. Open the **Actions** tab in GitHub to monitor:
   - **build-and-lint**: Installs dependencies with `pnpm install --frozen-lockfile`, runs `pnpm run lint`, `tsc --noEmit`, and `pnpm run build`.
   - **deploy-vercel**: Deploys to Vercel production once `build-and-lint` succeeds and `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` are set.
   - *(Note: `.github/workflows/update-readme.yml` also runs on pushes to `main` when non-README files change to keep `README.md` dependency/folder sections synced.)*

---

## Troubleshooting

- **Deployment skipped in GitHub Actions**: Confirm all three secrets (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`) exist under **Settings -> Secrets and variables -> Actions** (not only Environment secrets unless the workflow targets that environment).
- **`ERR_PNPM_OUTDATED_LOCKFILE` during install**: Run `pnpm install` locally and commit the updated `pnpm-lock.yaml` before pushing.
- **3D canvas or font issues after custom headers**: Avoid adding a strict `Content-Security-Policy` without testing Three.js WebGL shaders and `next/font/google` (`Inter`).
