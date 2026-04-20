# PROMPT_TEMPLATES.md

## Regra principal
Sempre anexar ou colar o conteúdo do `00_MASTER_CONTEXT.md` antes de pedir geração de código relevante.

## Prompt para especificação de tela
Descreva:
1. objetivo da tela
2. usuários que acessam
3. dados exibidos
4. ações possíveis
5. campos e tipos
6. validações
7. estados da tela
8. mensagens de erro
9. critérios de aceite
10. eventos que devem gerar log

## Prompt para componente de interface
Gerar front-end em Next.js + TypeScript + Tailwind + shadcn/ui com:
- componentes reutilizáveis
- loading, vazio e erro
- aderência ao contexto do produto

## Prompt para schema Prisma
Gerar ou atualizar schema com:
- multi-tenant por officeId
- enums quando adequado
- Decimal para valores monetários
- createdAt e updatedAt
- índices úteis

## Prompt para testes
Gerar testes de:
- sucesso
- falha de validação
- falha de permissão
- cenários de borda
