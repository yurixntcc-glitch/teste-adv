# 07_ARCHITECTURE.md

## 1. Objetivo do documento

Este documento define a arquitetura inicial do **JurisFlow** para o MVP.

Ele orienta:

- stack tecnológica
- estrutura do projeto
- separação por módulos
- autenticação e autorização
- padrão de código
- padrões de API
- estratégia de armazenamento
- logging
- segurança mínima
- uso de IA no desenvolvimento

O objetivo não é criar arquitetura excessivamente complexa. O objetivo é criar uma base sólida, simples e escalável o suficiente para sair do MVP sem virar caos técnico.

---

## 2. Princípios arquiteturais

1. Simplicidade antes de sofisticação.
2. Separação por domínio funcional.
3. Regras de negócio não devem ficar espalhadas em componentes visuais.
4. Multi-tenant desde o início.
5. Segurança como requisito de entrada.
6. Código gerado por IA deve obedecer contexto central e padrão fixo.
7. Toda parte crítica deve ser testável e auditável.
8. O sistema deve ser evolutivo, sem depender de reescrita precoce.

---

## 3. Stack recomendada

## 3.1 Aplicação principal
- **Next.js**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**

## 3.2 Banco e ORM
- **PostgreSQL**
- **Prisma ORM**

## 3.3 Autenticação
- **Auth.js** ou **Clerk**

## 3.4 Armazenamento de arquivos
- **Supabase Storage** ou serviço compatível com S3

## 3.5 E-mail transacional
- **Resend**

## 3.6 Hospedagem
- **Vercel** para aplicação
- banco PostgreSQL gerenciado

## Decisão recomendada
Para o MVP, a melhor relação entre velocidade, clareza e capacidade de manutenção é:

- Next.js
- TypeScript
- Tailwind
- shadcn/ui
- Prisma
- PostgreSQL
- Auth.js
- Supabase Storage
- Resend

---

## 4. Estratégia arquitetural

## 4.1 Modelo recomendado
Adotar aplicação web principal em Next.js com App Router e organização por módulos de domínio.

## 4.2 Abordagem de backend
Para o MVP, o backend pode ser implementado dentro do próprio Next.js, usando:

- route handlers
- server actions quando fizer sentido
- services internos em `features/` e `lib/`

## 4.3 O que evitar no início
- microserviços
- event bus complexo
- múltiplos backends separados
- filas distribuídas sem necessidade real
- abstrações excessivas antes de validar produto

---

## 5. Estrutura de pastas recomendada

```txt
app/
  (auth)/
    login/
    forgot-password/
  (dashboard)/
    dashboard/
    leads/
    proposals/
    contracts/
    documents/
    cases/
    tasks/
    charges/
    settings/
  api/

components/
  ui/
  shared/

features/
  auth/
  dashboard/
  leads/
  proposals/
  contracts/
  documents/
  cases/
  tasks/
  charges/
  users/
  settings/

lib/
  auth/
  db/
  permissions/
  validation/
  logging/
  storage/
  mail/
  utils/

prisma/
  schema.prisma

types/
```

---

## 6. Organização por módulo

Cada domínio deve concentrar sua lógica principal.

## Exemplo: `features/leads/`
Sugestão de estrutura:

```txt
features/leads/
  components/
  services/
  schemas/
  types/
  utils/
```

## Responsabilidade por pasta
- `components/`: componentes específicos do domínio
- `services/`: regras e operações principais
- `schemas/`: validações com Zod ou equivalente
- `types/`: tipos locais do domínio
- `utils/`: funções auxiliares do domínio

## Regra importante
A tela chama o serviço. O serviço fala com o banco. A regra de negócio não fica enterrada no componente visual.

---

## 7. Camadas recomendadas

## 7.1 Camada de apresentação
- páginas
- layouts
- componentes de interface
- formulários
- feedback visual

## 7.2 Camada de aplicação
- services por domínio
- casos de uso principais
- validação de regras antes da persistência

## 7.3 Camada de infraestrutura
- acesso ao banco
- autenticação
- armazenamento
- envio de e-mails
- logging

## Regra prática
Evitar acoplamento direto de tela com SQL/ORM.

---

## 8. Estratégia de autenticação

## 8.1 Requisito
O sistema precisa de autenticação segura e controle por perfil.

## 8.2 Estratégia recomendada
- login com e-mail e senha
- sessão segura
- recuperação de senha
- usuário vinculado a escritório
- autorização por papel

## 8.3 Regras mínimas
- usuário inativo não acessa
- usuário sem escritório válido não acessa áreas privadas
- sessão deve carregar `userId`, `officeId` e `role`

## 8.4 Dados mínimos na sessão
- `userId`
- `officeId`
- `roleName`
- `permissions`

---

## 9. Estratégia de autorização

## 9.1 Modelo recomendado
RBAC simples no MVP.

## 9.2 Perfis iniciais
- sócio
- advogado
- assistente
- financeiro

## 9.3 Ações sensíveis que exigem permissão
- excluir logicamente registros
- registrar pagamento
- cancelar cobrança
- visualizar documento sensível
- alterar perfil de usuário
- reabrir lead perdido
- abrir caso sem contrato assinado

## 9.4 Implementação prática
Criar helper central de autorização, por exemplo:

- `canViewSensitiveDocument()`
- `canRegisterPayment()`
- `canDeleteLead()`
- `canOpenCaseWithoutSignedContract()`

## Regra importante
Nunca confiar só na interface. Permissão deve ser validada no servidor.

---

## 10. Estratégia de multi-tenancy

## 10.1 Modelo
Multi-tenant por coluna `officeId`.

## 10.2 Regra central
Toda consulta operacional deve filtrar por `officeId` do usuário autenticado.

## 10.3 Cuidados
- não aceitar `officeId` vindo livremente do cliente
- derivar `officeId` da sessão
- validar relacionamentos cruzados
- evitar vazamento entre escritórios

---

## 11. Estratégia de banco de dados

## 11.1 ORM
Prisma ORM.

## 11.2 Boas práticas iniciais
- usar enums controlados
- usar `Decimal` para valores monetários
- criar índices para listas mais consultadas
- criar relacionamentos explícitos
- não usar nullable sem necessidade real

## 11.3 Padrões recomendados
- toda tabela operacional com `createdAt` e `updatedAt`
- exclusão lógica em entidades críticas
- logs imutáveis

---

## 12. Estratégia de validação

## 12.1 Ferramenta recomendada
**Zod** para validação de payloads, formulários e contratos de entrada.

## 12.2 Regra
Toda entrada do usuário deve ser validada antes de persistir.

## 12.3 Locais de validação
- formulários do frontend
- route handlers
- server actions
- serviços críticos

## 12.4 O que validar
- campos obrigatórios
- formato de e-mail
- datas
- enums
- faixas monetárias
- permissões lógicas

---

## 13. Estratégia de componentes

## 13.1 Componentes base
Usar `shadcn/ui` para acelerar consistência.

## 13.2 Componentes que devem ser padronizados cedo
- button
- input
- textarea
- select
- dialog
- drawer
- table
- badge
- card
- tabs
- dropdown menu
- form field wrapper

## 13.3 Componentes compartilhados do produto
Criar componentes próprios para:
- cabeçalho de módulo
- card de métrica
- tabela com filtros
- badge de status
- bloco de ações rápidas
- empty state
- loading state
- estado de erro

---

## 14. Estratégia de design system

## 14.1 Objetivo
Manter consistência visual sem gastar energia excessiva com branding complexo no início.

## 14.2 Princípios
- sobriedade
- clareza
- foco em leitura
- boa hierarquia visual
- interface limpa

## 14.3 Tokens mínimos a definir
- cores principais
- tons neutros
- tipografia
- spacing scale
- radius
- shadows
- estados semânticos: sucesso, alerta, erro, informação

## 14.4 Identidade sugerida
- azul escuro como cor principal
- cinzas neutros
- verde discreto para sucesso
- vermelho controlado para atraso ou erro

---

## 15. Estratégia de arquivos e documentos

## 15.1 Armazenamento
Arquivos devem ficar fora do banco, em storage apropriado.

## 15.2 No banco devem ficar
- nome do arquivo
- caminho do arquivo
- tipo MIME
- tamanho
- relação com caso ou solicitação
- status do documento

## 15.3 Regras mínimas
- validar tamanho
- validar tipo de arquivo
- gerar nome/caminho seguro
- restringir acesso por escritório e permissão
- registrar upload e download relevante em log

---

## 16. Estratégia de envio de e-mail

## 16.1 Usos iniciais
- recuperação de senha
- envio de proposta
- envio de contrato
- solicitação de documentos
- lembrete simples de cobrança

## 16.2 Boas práticas
- templates versionados
- assunto claro
- logs básicos de envio
- retry manual posterior, não necessariamente no MVP

---

## 17. Estratégia de logging e auditoria

## 17.1 Objetivo
Permitir rastreabilidade mínima para dados críticos.

## 17.2 Ações que devem gerar log
- criação de lead
- mudança de etapa do lead
- criação de proposta
- envio de contrato
- assinatura registrada
- upload de documento
- validação de documento
- criação de caso
- criação/alteração/cancelamento de cobrança
- registro de pagamento
- alterações de permissões

## 17.3 Implementação recomendada
Criar utilitário central de log, por exemplo:
- `logActivity({ officeId, userId, entityType, entityId, action, payload })`

---

## 18. Estratégia de tratamento de erros

## 18.1 Princípios
- erro técnico não deve ser exposto cru ao usuário
- erro de validação deve ser claro
- erro de permissão deve ser explícito
- erro de integração deve ser rastreável

## 18.2 Padrões
- mensagens padronizadas
- códigos de erro internos quando útil
- logs de erro no servidor

---

## 19. Estratégia de testes

## 19.1 MVP
O MVP não exige cobertura perfeita, mas precisa de testes mínimos nas partes críticas.

## 19.2 Prioridades de teste
### Testes unitários
- helpers de permissão
- validações principais
- services críticos

### Testes de integração
- criar lead
- converter lead em cliente
- gerar contrato
- abrir caso
- registrar cobrança
- registrar pagamento

### Testes de interface essenciais
- login
- criação de lead
- geração de proposta
- abertura de caso

## 19.3 Ferramentas possíveis
- Vitest
- Testing Library
- Playwright

---

## 20. Estratégia de observabilidade mínima

## 20.1 O que monitorar
- erros de servidor
- falhas de autenticação
- falhas de upload
- falhas de envio de e-mail
- tempo de resposta de endpoints principais

## 20.2 Nível do MVP
Pode começar simples, mas não deve ser cego.

---

## 21. Padrões de código

## 21.1 Convenções gerais
- TypeScript estrito
- nomes claros
- componentes com responsabilidade única
- funções pequenas
- evitar duplicação prematura
- comentários apenas quando agregarem contexto real

## 21.2 Padrão de nomes
- componentes: `PascalCase`
- funções: `camelCase`
- arquivos de domínio: coerentes com o módulo
- enums: `UPPER_SNAKE_CASE` nos valores

## 21.3 Padrão de services
Cada módulo deve ter serviços com nomes claros, por exemplo:
- `createLead`
- `updateLeadStatus`
- `createProposal`
- `generateContract`
- `openCase`
- `registerPayment`

---

## 22. Critérios de aceite técnicos do MVP

O MVP estará tecnicamente aceitável quando:

1. houver autenticação funcional por perfil
2. todas as entidades principais estiverem escopadas por escritório
3. o fluxo crítico funcionar de ponta a ponta
4. arquivos puderem ser enviados com segurança mínima
5. cobranças e pagamentos forem auditáveis
6. validações mínimas estiverem implementadas
7. o projeto estiver organizado por módulos, não por improviso

---

## 23. Método de uso de IA no desenvolvimento

## 23.1 Regra principal
A IA não deve gerar módulos inteiros sem contexto.

## 23.2 Base obrigatória
Todo prompt deve partir do arquivo `00_MASTER_CONTEXT.md`.

## 23.3 Sequência ideal com IA
1. descrever o objetivo do módulo
2. anexar regras de negócio relevantes
3. gerar schema/serviço/tela em separado
4. revisar o resultado
5. corrigir
6. testar

## 23.4 Exemplo de fluxo correto
- primeiro gerar especificação da tela
- depois gerar validação
- depois gerar service
- depois gerar componente
- depois gerar testes

---

## 24. Ordem recomendada de construção

### Fase 1
- autenticação
- sessão
- permissões
- layout base

### Fase 2
- leads
- funil
- histórico de atendimento

### Fase 3
- proposta
- contrato
- assinatura registrada

### Fase 4
- documentos
- caso
- tarefas iniciais

### Fase 5
- cobrança
- pagamento
- painel consolidado

---

## 25. Riscos arquiteturais a evitar

- começar sem multi-tenant
- misturar regra de negócio com componente visual
- deixar permissão só no frontend
- deixar upload sem controle
- deixar log para depois
- criar arquitetura grande demais para um MVP
- deixar a IA redefinir o padrão de código a cada prompt

---

## 26. Próximos entregáveis recomendados

Com base neste documento, os próximos arquivos ideais são:

1. `09_BACKLOG.md`
2. `schema.prisma`
3. `AUTHORIZATION_MATRIX.md`
4. `DESIGN_TOKENS.md`
5. `PROMPT_TEMPLATES.md`

