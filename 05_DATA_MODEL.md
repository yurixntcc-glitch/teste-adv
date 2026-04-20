# 05_DATA_MODEL.md

## 1. Objetivo do documento

Este documento define o modelo de dados inicial do produto **JurisFlow**, com foco no MVP.

Ele serve para orientar:

- modelagem do banco
- criação do schema Prisma
- definição de enums
- relacionamentos
- regras de integridade
- validações mínimas
- geração assistida por IA

Este modelo foi pensado para um SaaS jurídico com múltiplos escritórios, controle por perfis e rastreabilidade de ações críticas.

---

## 2. Princípios de modelagem

1. Todo dado operacional pertence a um escritório.
2. O sistema deve ser multi-tenant desde o início.
3. Campos de status devem usar enum controlado.
4. Valores monetários devem usar decimal, nunca float.
5. Tabelas operacionais devem ter `createdAt` e `updatedAt`.
6. Dados críticos devem preferir exclusão lógica em vez de exclusão física.
7. Ações críticas devem gerar trilha de auditoria.
8. O modelo deve priorizar clareza e evolução gradual, evitando complexidade prematura.

---

## 3. Escopo do MVP coberto por este modelo

O modelo cobre os seguintes módulos:

- escritórios
- usuários e perfis
- leads
- clientes
- propostas
- contratos
- solicitações de documentos
- documentos
- casos
- tarefas
- cobranças
- pagamentos
- logs de atividade

---

## 4. Entidades principais

## 4.1 Office
Representa o escritório de advocacia.

### Campos
- `id`
- `name`
- `slug`
- `documentNumber` opcional
- `email` opcional
- `phone` opcional
- `isActive`
- `createdAt`
- `updatedAt`

### Regras
- `slug` deve ser único.
- Todo usuário pertence a um `office`.
- Todo dado operacional deve estar vinculado a um `officeId`.

---

## 4.2 Role
Representa o perfil de acesso dentro do escritório.

### Perfis iniciais recomendados
- sócio
- advogado
- assistente
- financeiro

### Campos
- `id`
- `officeId`
- `name`
- `permissionsJson`
- `createdAt`
- `updatedAt`

### Regras
- Um escritório pode ter perfis padrão e perfis customizados.
- `permissionsJson` deve permitir evolução sem alterar o schema logo no início.

---

## 4.3 User
Representa um usuário do sistema.

### Campos
- `id`
- `officeId`
- `roleId`
- `name`
- `email`
- `passwordHash`
- `isActive`
- `lastLoginAt` opcional
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Regras
- `email` deve ser único dentro do sistema ou, no mínimo, dentro do escritório.
- Usuário inativo não pode autenticar.
- Usuário excluído logicamente não deve desaparecer dos logs históricos.

---

## 4.4 Lead
Representa um possível cliente ainda não contratado.

### Campos
- `id`
- `officeId`
- `ownerId`
- `name`
- `email` opcional
- `phone`
- `practiceArea`
- `source`
- `status`
- `notes` opcional
- `lastContactAt` opcional
- `lostReason` opcional
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `LeadStatus`
- `NEW`
- `IN_SERVICE`
- `UNDER_REVIEW`
- `PROPOSAL_SENT`
- `AWAITING_SIGNATURE`
- `CONVERTED`
- `LOST`

### Regras
- Todo lead deve ter responsável.
- Todo lead deve ter status.
- Lead marcado como `CONVERTED` deve possuir vínculo com cliente.
- Lead marcado como `LOST` deve poder armazenar motivo.

---

## 4.5 LeadInteraction
Representa o histórico de contato e atendimento inicial.

### Campos
- `id`
- `officeId`
- `leadId`
- `userId`
- `type`
- `description`
- `createdAt`

### Enum sugerido: `LeadInteractionType`
- `CALL`
- `WHATSAPP`
- `EMAIL`
- `MEETING`
- `NOTE`

### Regras
- Todo lead deve aceitar múltiplas interações.
- O histórico deve ser imutável na prática, salvo correção autorizada.

---

## 4.6 Client
Representa um cliente contratado.

### Campos
- `id`
- `officeId`
- `leadId` opcional
- `name`
- `email` opcional
- `phone` opcional
- `documentNumber` opcional
- `birthDate` opcional
- `notes` opcional
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Regras
- Um cliente pode ter origem em um lead convertido.
- Um cliente pode possuir vários casos.

---

## 4.7 Proposal
Representa a proposta comercial apresentada ao lead.

### Campos
- `id`
- `officeId`
- `leadId`
- `createdByUserId`
- `title`
- `description` opcional
- `amount`
- `paymentType`
- `validityDate`
- `status`
- `notes` opcional
- `sentAt` opcional
- `acceptedAt` opcional
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `ProposalStatus`
- `DRAFT`
- `SENT`
- `ACCEPTED`
- `REJECTED`
- `EXPIRED`

### Enum sugerido: `PaymentType`
- `ONE_TIME`
- `INSTALLMENTS`
- `MONTHLY`
- `SUCCESS_FEE`
- `HYBRID`

### Regras
- Toda proposta deve ter valor ou critério equivalente, mas para o MVP recomenda-se valor obrigatório.
- Proposta aceita pode gerar contrato.
- Proposta expirada não pode ser aceita sem reabertura.

---

## 4.8 Contract
Representa o contrato jurídico-comercial.

### Campos
- `id`
- `officeId`
- `leadId` opcional
- `clientId` opcional
- `proposalId` opcional
- `createdByUserId`
- `title`
- `contentSnapshot`
- `status`
- `sentAt` opcional
- `signedAt` opcional
- `signatureProvider` opcional
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `ContractStatus`
- `DRAFT`
- `SENT`
- `SIGNED`
- `CANCELED`

### Regras
- O contrato deve guardar snapshot do conteúdo efetivamente enviado.
- Um contrato assinado permite converter o lead em cliente e abrir caso.
- Alterações após assinatura devem gerar novo contrato ou aditivo, não sobrescrever o conteúdo assinado.

---

## 4.9 Case
Representa o caso ou demanda efetivamente aberta no escritório.

### Campos
- `id`
- `officeId`
- `clientId`
- `ownerId`
- `contractId` opcional
- `title`
- `practiceArea`
- `status`
- `summary` opcional
- `openedAt`
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `CaseStatus`
- `AWAITING_DOCUMENTS`
- `OPENING`
- `ACTIVE`
- `WAITING_CLIENT`
- `CLOSED`

### Regras
- Todo caso deve ter cliente e responsável.
- Caso pode ser criado automaticamente após contrato assinado.
- Caso não deve ser removido fisicamente no MVP.

---

## 4.10 DocumentRequest
Representa uma solicitação de documento feita ao cliente.

### Campos
- `id`
- `officeId`
- `caseId`
- `title`
- `description` opcional
- `isRequired`
- `status`
- `dueDate` opcional
- `createdAt`
- `updatedAt`

### Enum sugerido: `DocumentRequestStatus`
- `PENDING`
- `RECEIVED`
- `VALIDATED`

### Regras
- Uma solicitação pode existir antes do upload real do documento.
- O status da solicitação não substitui o controle do arquivo em si, mas o simplifica no MVP.

---

## 4.11 Document
Representa o arquivo efetivamente enviado ou anexado.

### Campos
- `id`
- `officeId`
- `caseId`
- `documentRequestId` opcional
- `uploadedByUserId` opcional
- `uploadedByClientName` opcional
- `fileName`
- `storagePath`
- `mimeType`
- `sizeInBytes`
- `status`
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `DocumentStatus`
- `RECEIVED`
- `VALIDATED`
- `REJECTED`

### Regras
- Exclusão deve ser lógica.
- Download de documento deve ser auditável.
- Arquivo rejeitado deve manter registro do motivo em log ou campo adicional futuro.

---

## 4.12 Task
Representa tarefa operacional do caso.

### Campos
- `id`
- `officeId`
- `caseId`
- `assignedToUserId`
- `createdByUserId`
- `title`
- `description` opcional
- `priority`
- `status`
- `dueDate` opcional
- `sourceType` opcional
- `createdAt`
- `updatedAt`
- `completedAt` opcional
- `deletedAt` opcional

### Enum sugerido: `TaskPriority`
- `LOW`
- `MEDIUM`
- `HIGH`

### Enum sugerido: `TaskStatus`
- `TODO`
- `IN_PROGRESS`
- `DONE`
- `CANCELED`

### Enum sugerido: `TaskSourceType`
- `MANUAL`
- `CASE_OPENING`
- `DOCUMENT_PENDING`
- `CHARGE_OVERDUE`

### Regras
- Toda tarefa deve ter responsável.
- Tarefas automáticas devem ser identificáveis pela origem.
- Tarefas concluídas devem manter histórico.

---

## 4.13 Charge
Representa cobrança ou parcela financeira.

### Campos
- `id`
- `officeId`
- `caseId`
- `createdByUserId`
- `title`
- `amount`
- `dueDate`
- `installmentNumber` opcional
- `totalInstallments` opcional
- `status`
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

### Enum sugerido: `ChargeStatus`
- `CREATED`
- `SENT`
- `PAID`
- `OVERDUE`
- `CANCELED`

### Regras
- Toda cobrança deve ter valor e vencimento.
- Cobrança vencida deve poder ser recalculada por rotina ou consulta.
- Cancelamento deve exigir perfil com permissão.

---

## 4.14 Payment
Representa o registro de pagamento de uma cobrança.

### Campos
- `id`
- `officeId`
- `chargeId`
- `recordedByUserId`
- `amount`
- `paidAt`
- `method`
- `note` opcional
- `createdAt`
- `updatedAt`

### Enum sugerido: `PaymentMethod`
- `PIX`
- `BANK_SLIP`
- `CREDIT_CARD`
- `DEBIT_CARD`
- `BANK_TRANSFER`
- `CASH`
- `OTHER`

### Regras
- Uma cobrança pode ter um ou mais pagamentos, embora no MVP normalmente haja 1:1.
- Pagamento registrado deve atualizar o status da cobrança para `PAID` quando quitada integralmente.
- Alterações em pagamento devem gerar log.

---

## 4.15 ActivityLog
Representa trilha de auditoria.

### Campos
- `id`
- `officeId`
- `userId` opcional
- `entityType`
- `entityId`
- `action`
- `payloadJson` opcional
- `createdAt`

### Enum sugerido: `EntityType`
- `LEAD`
- `PROPOSAL`
- `CONTRACT`
- `CLIENT`
- `CASE`
- `DOCUMENT`
- `TASK`
- `CHARGE`
- `PAYMENT`
- `USER`

### Regras
- Log não deve ser apagado pelo usuário comum.
- Log deve registrar ações críticas e mudanças relevantes.

---

## 5. Relacionamentos resumidos

- `Office` 1:N `User`
- `Office` 1:N `Role`
- `Office` 1:N `Lead`
- `Lead` 1:N `LeadInteraction`
- `Lead` 1:N `Proposal`
- `Lead` 1:N `Contract`
- `Lead` 0:1 `Client`
- `Client` 1:N `Case`
- `Case` 1:N `DocumentRequest`
- `Case` 1:N `Document`
- `Case` 1:N `Task`
- `Case` 1:N `Charge`
- `Charge` 1:N `Payment`
- `Office` 1:N `ActivityLog`

---

## 6. Regras de integridade

## 6.1 Integridade por escritório
- Nenhum relacionamento operacional pode cruzar `officeId` diferente.
- Toda consulta autenticada deve respeitar escopo do escritório.

## 6.2 Integridade de lead para cliente
- Lead convertido deve apontar para cliente correspondente.
- Cliente originado de lead deve preservar vínculo histórico.

## 6.3 Integridade de caso
- Caso sem cliente não deve existir.
- Caso deve possuir responsável ativo.

## 6.4 Integridade de cobrança
- Soma de pagamentos não deve ultrapassar o valor da cobrança sem regra explícita.
- Pagamento sem cobrança vinculada é inválido.

## 6.5 Integridade de documentos
- Documento deve pertencer a um caso.
- Documento vinculado a solicitação deve compartilhar o mesmo `caseId`.

---

## 7. Índices recomendados

### Índices iniciais úteis
- `User(officeId, email)`
- `Lead(officeId, status)`
- `Lead(officeId, ownerId)`
- `Proposal(officeId, status)`
- `Contract(officeId, status)`
- `Case(officeId, status)`
- `Task(officeId, assignedToUserId, status)`
- `Charge(officeId, status, dueDate)`
- `Payment(officeId, paidAt)`
- `ActivityLog(officeId, entityType, entityId)`

---

## 8. Campos que merecem enumeração controlada

Criar enums desde cedo para:

- status de lead
- status de proposta
- status de contrato
- status de caso
- status de documento
- status de solicitação de documento
- prioridade da tarefa
- status da tarefa
- status da cobrança
- método de pagamento
- tipo de interação com lead
- tipo de origem de tarefa

---

## 9. Exclusão lógica

Aplicar exclusão lógica preferencialmente em:

- usuários
- leads
- clientes
- propostas
- contratos
- casos
- documentos
- tarefas
- cobranças

Não aplicar exclusão lógica, em regra, em:

- pagamentos
- logs

Nesses casos, preferir correção por ajuste e rastreabilidade.

---

## 10. Validações mínimas de domínio

## Lead
- nome obrigatório
- telefone obrigatório
- responsável obrigatório
- status obrigatório

## Proposal
- título obrigatório
- valor obrigatório no MVP
- data de validade obrigatória
- status obrigatório

## Contract
- título obrigatório
- conteúdo obrigatório
- status obrigatório

## Case
- cliente obrigatório
- responsável obrigatório
- área obrigatória
- título obrigatório

## Task
- título obrigatório
- responsável obrigatório
- status obrigatório

## Charge
- título obrigatório
- valor obrigatório
- vencimento obrigatório
- status obrigatório

## Payment
- valor obrigatório
- data do pagamento obrigatória
- método obrigatório

---

## 11. Decisões de simplificação do MVP

Para acelerar o MVP, o modelo adota algumas simplificações conscientes:

1. Não há módulo de processo judicial completo.
2. Não há entidades complexas de partes contrárias, tribunais e andamentos.
3. Não há modelagem de assinatura eletrônica profunda, apenas status e metadados básicos.
4. Não há motor avançado de automação; tarefas automáticas podem nascer por gatilhos simples.
5. Não há estrutura completa de faturamento recorrente sofisticado; cobranças e parcelas já resolvem a primeira necessidade.

---

## 12. Entregável seguinte recomendado

Com base neste documento, o próximo passo técnico deve ser:

1. gerar o `schema.prisma`
2. gerar enums e relações
3. revisar constraints e índices
4. só então criar migrations

