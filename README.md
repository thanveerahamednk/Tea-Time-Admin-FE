# Tea Time - Enterprise F&B ERP
**Author:** Thanveer Ahamed

Enterprise Resource Planning system for **Tea Time**, managing 40+ outlets, POS orders, live kitchen displays, menu engineering, central inventory, employees, and expenses.

---

## Prerequisites

- **Node.js**: `24.x` (Vercel selects the available minor/patch release)
- **Package Manager**: `pnpm@12.11.2`, as pinned in `package.json`

---

## Quick Start Guide

### 1. Extract and Open the Directory
Open your terminal and navigate to the project directory:
```bash
cd tea-time-admin
```

### 2. Install Dependencies
Using **pnpm** (recommended):
```bash
pnpm install
```
*(Or with npm if you prefer: `npm install`)*

### 3. Start the Development Server
```bash
pnpm run dev
```
*(Or with npm: `npm run dev`)*

The application will start on:
👉 **`http://localhost:3000`**

---

## Available Scripts

- **`pnpm run dev`**: Starts the local Vite development server on port 3000.
- **`pnpm run build`**: Builds optimized production assets in the `dist/` directory.
- **`pnpm run preview`**: Previews the production build locally.
- **`pnpm run lint`**: Runs TypeScript type checking (`tsc --noEmit`).

## Vercel deployment

Import the repository with its root directory set to the project root. `vercel.json` selects Vite, runs `pnpm run build`, serves `dist`, and routes page refreshes such as `/users` back to the React app.

Keep the install command on automatic detection so Vercel uses the pinned pnpm version and the committed lockfile. Use Node.js `24.x` in the project settings.

`pnpm-workspace.yaml` explicitly permits the lifecycle scripts for `@google/genai`, `esbuild`, and `protobufjs`. Placeholder approvals cause `ERR_PNPM_IGNORED_BUILDS` during CI installation. Review any newly reported package and record an explicit `true` or `false` decision; do not disable build-script checks globally.

---

## Default Login Credentials

- **Email**: `admin@teatimegroup.com`
- **Password**: `Password@2026`
*(Or any valid email and 6+ character password)*
