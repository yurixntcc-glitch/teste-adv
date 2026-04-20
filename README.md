# JurisFlow - Starter Técnico

Base inicial da Fase 1 (fundação técnica), seguindo os documentos do workspace.

## Rodando local

1. Copie variáveis:
   ```bash
   cp .env.example .env
   ```
2. Instale dependências:
   ```bash
   npm install
   ```
3. Gere Prisma Client:
   ```bash
   npm run prisma:generate
   ```
4. Execute migration:
   ```bash
   npm run prisma:migrate
   ```
5. Popule seed:
   ```bash
   npm run db:seed
   ```
6. Suba app:
   ```bash
   npm run dev
   ```
