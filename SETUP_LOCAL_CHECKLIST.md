# SETUP_LOCAL_CHECKLIST.md

## Pré-requisitos
- Node.js LTS
- PostgreSQL
- Git

## Passo a passo
1. criar projeto base
2. copiar `.env.example` para `.env`
3. ajustar `DATABASE_URL` e `AUTH_SECRET`
4. rodar `prisma generate`
5. rodar migration inicial
6. rodar seed
7. executar `npm run dev`

## Checklist técnico
- [ ] Projeto sobe sem erro
- [ ] Banco conecta
- [ ] Migration aplica
- [ ] Seed executa
- [ ] Login funciona
- [ ] Rotas protegidas funcionam
