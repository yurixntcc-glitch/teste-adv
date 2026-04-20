# IMPLEMENTATION_SEQUENCE.md

## Objetivo
Definir a ordem exata de implementação do JurisFlow e a sequência recomendada de interação com IAs como Codex, Claude Code e afins.

## Regra principal
Não pedir “construa tudo”.
Implementar em camadas pequenas, com contexto controlado, revisão e teste entre uma etapa e outra.

---

## Fase 0. Preparação do workspace

### Passo 0.1
Ler e consolidar:
- `README_WORKSPACE.md`
- `00_MASTER_CONTEXT.md`
- `01_PRODUCT_VISION.md`
- `02_USER_FLOW.md`
- `03_SCREEN_SPECS.md`
- `05_DATA_MODEL.md`
- `07_ARCHITECTURE.md`
- `08_SECURITY_BASELINE.md`
- `09_BACKLOG.md`
- `AUTHORIZATION_MATRIX.md`

### Passo 0.2
Criar repositório com estrutura documental e técnica inicial.

### Passo 0.3
Fixar stack e convenções.
Não mudar framework ou ORM no meio da execução sem motivo forte.

---

## Fase 1. Fundação técnica

### Ordem de implementação
1. projeto base Next.js + TypeScript
2. Tailwind + shadcn/ui
3. PostgreSQL + Prisma
4. variáveis de ambiente
5. lint/format
6. estrutura de pastas por domínio

### Prompt recomendado para IA
Usar o prompt de módulo com foco em setup técnico e anexar:
- `00_MASTER_CONTEXT.md`
- `07_ARCHITECTURE.md`

### Saída esperada
- app inicial
- estrutura de pastas
- banco conectado
- Prisma configurado

---

## Fase 2. Autenticação e perfis

### Ordem de implementação
1. schema inicial com Office, User, Role, ActivityLog
2. seed inicial
3. login
4. sessão
5. proteção de rotas
6. logout
7. função base de autorização

### Documentos para anexar
- `00_MASTER_CONTEXT.md`
- `05_DATA_MODEL.md`
- `07_ARCHITECTURE.md`
- `AUTHORIZATION_MATRIX.md`
- `08_SECURITY_BASELINE.md`

### Saída esperada
- usuário entra
- sistema conhece seu escritório
- sistema conhece seu perfil
- sistema bloqueia ação sem permissão

---

## Fase 3. Layout e navegação

### Ordem de implementação
1. layout autenticado
2. menu lateral
3. cabeçalho
4. dashboard placeholder
5. rotas base dos módulos

### Documentos para anexar
- `00_MASTER_CONTEXT.md`
- `03_SCREEN_SPECS.md`
- `07_ARCHITECTURE.md`

### Saída esperada
- navegação funcionando
- layout consistente
- base visual pronta para os módulos

---

## Fase 4. Leads

### Ordem de implementação
1. modelar Lead
2. migration
3. lista de leads
4. criação de lead
5. detalhe do lead
6. edição de lead
7. histórico de atendimento
8. logs do módulo

### Documentos para anexar
- `00_MASTER_CONTEXT.md`
- `03_SCREEN_SPECS.md`
- `05_DATA_MODEL.md`
- `09_BACKLOG.md`

### Saída esperada
- usuário consegue cadastrar e acompanhar leads

---

## Fase 5. Funil

### Ordem de implementação
1. enum/status do lead
2. tela do funil
3. mudança de etapa
4. regras de lead perdido/reabertura
5. logs de transição

### Saída esperada
- usuário consegue mover leads no fluxo sem perder rastreabilidade

---

## Fase 6. Propostas

### Ordem de implementação
1. modelar Proposal
2. migration
3. tela/form de proposta
4. vínculo com lead
5. status da proposta
6. envio lógico
7. testes principais

### Saída esperada
- proposta criada, editada e vinculada ao lead

---

## Fase 7. Contratos

### Ordem de implementação
1. modelar Contract
2. migration
3. geração de contrato
4. snapshot do conteúdo
5. status do contrato
6. registro de assinatura
7. conversão do lead em cliente

### Saída esperada
- lead contratado consegue virar cliente

---

## Fase 8. Clientes e casos

### Ordem de implementação
1. modelar Client
2. modelar Case
3. migration
4. abertura de caso
5. detalhe do caso
6. status do caso

### Saída esperada
- cliente e caso criados com vínculo correto

---

## Fase 9. Documentos

### Ordem de implementação
1. modelar DocumentRequest
2. modelar Document
3. integração de storage
4. solicitação de documentos
5. upload
6. status pendente/recebido/validado
7. restrição de acesso e logs

### Saída esperada
- documentos ficam organizados e auditáveis

---

## Fase 10. Tarefas

### Ordem de implementação
1. modelar Task
2. migration
3. criação de tarefa
4. atribuição
5. conclusão
6. destaque de vencidas

### Saída esperada
- equipe acompanha pendências do caso

---

## Fase 11. Cobranças e pagamentos

### Ordem de implementação
1. modelar Charge
2. modelar Payment
3. migration
4. criação de cobrança
5. registro de pagamento
6. status vencida
7. restrição por perfil
8. logs financeiros

### Saída esperada
- escritório controla o que tem a receber com trilha de auditoria

---

## Fase 12. Dashboard real do MVP

### Ordem de implementação
1. indicadores de leads
2. indicadores de propostas
3. contratos assinados
4. documentos pendentes
5. cobranças a vencer
6. cobranças vencidas

### Saída esperada
- painel mostra estado real da operação

---

## Método operacional por módulo

Para cada módulo, seguir esta ordem:

### Etapa A. Entender
- reler contexto mestre
- reler tela e regra do módulo

### Etapa B. Especificar
- gerar especificação funcional detalhada se necessário
- confirmar regras de negócio

### Etapa C. Modelar
- atualizar schema Prisma
- gerar migration

### Etapa D. Implementar backend
- service
- validação
- autorização
- logs

### Etapa E. Implementar interface
- tela
- componentes
- estados
- erros

### Etapa F. Testar
- caso de sucesso
- erro de validação
- erro de permissão
- cenários de borda

### Etapa G. Documentar
- atualizar backlog
- atualizar arquivo afetado se regra mudou

---

## Sequência recomendada de prompts para IA por tarefa

### Prompt 1
Pedir resumo do módulo:
- objetivos
- entidades
- regras
- riscos

### Prompt 2
Pedir modelagem:
- schema Prisma
- enums
- índices
- constraints

### Prompt 3
Pedir backend:
- service
- validação
- autorização
- logging

### Prompt 4
Pedir interface:
- tela principal
- subcomponentes
- estados

### Prompt 5
Pedir testes:
- sucesso
- erro
- permissão
- borda

### Prompt 6
Pedir revisão crítica do que foi gerado

---

## Regra de controle de qualidade
Nunca aceitar saída da IA sem verificar:
- aderência ao contexto do produto
- respeito a officeId
- respeito a permissões
- logs em ações críticas
- clareza dos nomes
- coerência com o MVP

---

## Regra de corte de escopo
Se surgir pressão para acelerar:
- manter o fluxo crítico do MVP
- cortar estética não essencial
- cortar automações não essenciais
- cortar integrações não essenciais

Não cortar:
- autenticação
- autorização
- multi-tenant
- logs críticos
- integridade de cobrança
- integridade de contrato

---

## Ordem exata recomendada para começar amanhã

1. configurar projeto base
2. configurar banco e Prisma
3. criar entidades Office/User/Role/ActivityLog
4. implementar autenticação
5. implementar autorização base
6. criar layout autenticado
7. começar módulo Leads

Essa é a sequência mais racional.

---

## Critério de avanço entre fases
Só avançar de fase quando:
- build estiver estável
- schema estiver coerente
- regra de autorização estiver aplicada
- documentação mínima do módulo estiver atualizada

---

## Fechamento
A execução do JurisFlow deve ser tratada como construção orientada por contexto, não como geração aleatória de código.
A IA acelera muito, desde que a ordem e os limites sejam mantidos.
