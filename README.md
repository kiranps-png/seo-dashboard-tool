# SEO Tool Dashboard

A professional, high-fidelity SEO, Traffic, and Keywords analysis tool built with **React**, **Vite**, and **TypeScript**.

## Features

- **Dashboard**: Overview of traffic, authority scores, and site health.
- **Site Audit**: Detailed health checks, error tracking, and issue prioritization.
- **Organic Research**: Keyword position tracking, volume analysis, and difficulty metrics.
- **Paid Traffic**: Ad copy previews and PPC keyword analysis.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to the URL shown in the terminal (usually `http://localhost:5173`).

### Troubleshooting (Windows PowerShell)

If you see an error like `running scripts is disabled on this system` (PSSecurityException):

1. **Option 1**: Run commands using `cmd` prefix:
   ```bash
   cmd /c "npm run dev"
   ```

2. **Option 2**: Use `npm.cmd` directly:
   ```bash
   npm.cmd install
   npm.cmd run dev
   ```

3. **Option 3**: Allow script execution (run in PowerShell as Admin):
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

## Building for Production

To build the application for production:

```bash
npm run build
```

## Technologies

- React 18
- Vite
- TypeScript
- Recharts (Data Visualization)
- Lucide React (Icons)
- Vanilla CSS (Variables & Dark Mode)
