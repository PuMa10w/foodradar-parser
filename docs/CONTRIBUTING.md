# Contributing

## Setup
\`\`\`bash
npm install
docker-compose up -d
\`\`\`

## Development
- Frontend: \`npm run dev --workspace=frontend\`
- Backend: \`npm run start:dev --workspace=backend\`
- Scraper: \`python services/scraper/src/scraper.py\`

## Testing
\`\`\`bash
npm run test --workspace=frontend
npm run test --workspace=backend
\`\`\`

## Code Style
- TypeScript + ESLint
- Prettier для форматирования
- Conventional commits
