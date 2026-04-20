# REPOSITORY_STARTER.md

## Estrutura sugerida

```txt
jurisflow/
  app/
  components/
  features/
  lib/
  prisma/
  public/
  types/
  middleware.ts
  .env.example
  package.json
  README.md
```

## Regra de organização
Toda regra de negócio deve ficar fora da UI.
A UI chama actions, services ou utilitários de domínio.
