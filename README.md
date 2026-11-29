# AV // PROTOCOL v2 — Engineer Edition
React gaming portfolio with a synthetic paper-trading engine and the professional content from the supplied portfolio-react.zip.

## Run locally
Node.js 20+ (22 recommended). `npm install`, `npm run dev`. Production: `npm run build`, `npm run preview`. Vercel: Vite preset, output `dist`.

## Gameplay
Virtual INR 100,000, four synthetic assets, automatic market updates, candles/line, buy/sell, holdings and P&L, speed and pause, persistent local browser state. Eight weighted achievements (1,350 XP total) reward actual execution, full liquidation, holding three assets, inspecting four project dossiers, reviewing six skills and ten career milestones, opening a published article and opening the CV. Earned achievements persist until reset. Professional awards are separate from game rewards. No real market data, brokerage or money.

## Source content
`src/content.js` imports the original four projects, six skill categories (including original self-reported percentages), ten experience bullets, original metrics, tickers, professional awards and contact links. `public/Balajee_CV.pdf` is the original unmodified résumé. No individual project URLs exist in the supplied source. The original Medium RSS-to-JSON endpoint is used at runtime, with a direct Medium fallback. The contact form opens a mailto draft instead of relying on the old EmailJS integration; the visitor must send it. No original environment files, Git history, node_modules, or unrelated database files are included. Visual-only labels and duplicated old chart decorations are replaced by the new game interface.

## Checks
`npm test` runs four engine tests. JSX syntax validated using Babel parser. Production build not verified because npm dependencies are unavailable in the creation environment. External Medium service and email client behavior depend on visitor environment.
