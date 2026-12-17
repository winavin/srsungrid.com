# S.R. Sungrid — Official Corporate Website

Corporate web application for **S.R. Sungrid Pvt. Ltd.** (`srsungrid.com`), built with React, TypeScript, and Vite.

## Key Capabilities Showcased
- Solar EPC Project Execution
- Transmission Tower Installation
- GSS End Bay Development (33 kV / 132 kV)
- Precast Boundary Wall Compound Construction
- Rooftop Solar EPC
- DTH Machine Piling Services
- Project Liaisoning Services (MEDA, Grid Connectivity, Land & R.O.W.)

## Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
```

## Automated cPanel FTP Deployment (GitHub Actions)

Every push to `main` automatically runs `npm ci`, `npm run lint`, `npm run build`, and deploys `./dist/` via FTPS into your FTP account's root directory (`./`, mapped to `/srsungrid.com` in cPanel).

Clean URLs (`/` and `/contact`, with `.html` stripped/hidden) are enforced via [public/.htaccess](public/.htaccess), which Vite copies into `dist/.htaccess` on every build.

Add these three repository secrets in **GitHub → Settings → Secrets and variables → Actions**:
- `FTP_SERVER` (e.g., `ftp.srsungrid.com` or your cPanel server hostname)
- `FTP_USERNAME` (your cPanel FTP account username rooted at `/srsungrid.com`)
- `FTP_PASSWORD` (your cPanel FTP account password)
