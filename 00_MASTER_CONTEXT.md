# 00_MASTER_CONTEXT.md

## 1. Visão geral do produto

### Nome provisório
JurisFlow

### Descrição curta
JurisFlow é um sistema SaaS para escritórios de advocacia pequenos e médios que organiza o caminho entre o primeiro contato do cliente e o recebimento dos honorários iniciais.

### Objetivo principal
Ajudar escritórios a:
- atender novos clientes com mais rapidez
- fechar mais contratos
- organizar documentos desde o início
- abrir casos sem bagunça
- controlar melhor a cobrança e o recebimento

### Problema central
Hoje, muitos escritórios operam com excesso de improviso:
- contatos entram por WhatsApp e se perdem
- propostas saem tarde
- contratos não seguem padrão
- documentos chegam picados
- o início do caso é desorganizado
- a cobrança fica mal controlada

### Consequências do problema
- perda de clientes
- retrabalho
- atraso operacional
- dependência de memória e improviso
- inadimplência
- dificuldade de crescimento

### Proposta de valor
JurisFlow ajuda o escritório a atender melhor, fechar mais clientes, organizar o início dos casos e controlar melhor a cobrança.

### Proposta de valor curta
Mais cliente fechado, menos bagunça e melhor recebimento.

---

## 2. Público-alvo

### Público-alvo inicial
Escritórios de advocacia de pequeno e médio porte, especialmente com 2 a 15 pessoas.

### Nichos iniciais preferenciais
Escolher um único nicho para a primeira fase:
- previdenciário
- família
- trabalhista reclamante
- imobiliário
- empresarial recorrente

### Comprador principal
- sócio-dono
- sócio administrador
- coordenador operacional

### O que esse comprador quer
- perder menos clientes
- ganhar velocidade no atendimento
- padronizar contratação
- reduzir bagunça interna
- controlar melhor pagamentos

---

## 3. Escopo do MVP

### O que entra no MVP
- cadastro de leads e clientes
- funil de atendimento
- registro de histórico de atendimento
- geração de proposta
- geração de contrato
- registro de assinatura
- checklist de documentos
- abertura do caso
- tarefas iniciais
- controle básico de cobrança
- painel principal com indicadores simples

### O que fica fora do MVP
- monitoramento massivo de andamentos processuais
- integração ampla com tribunais
- IA para petições
- ERP jurídico completo
- app mobile nativo
- analytics avançado
- portal completo do cliente
- integrações numerosas com terceiros

### Regra de foco do MVP
O MVP precisa entregar valor em um fluxo completo, não muitas funções soltas.

---

## 4. Fluxo principal do sistema

1. novo contato entra
2. lead é cadastrado
3. atendimento inicial é registrado
4. lead avança no funil
5. proposta é gerada
6. contrato é enviado
7. assinatura é registrada
8. documentos são solicitados
9. documentos são conferidos
10. caso é aberto
11. tarefas iniciais são criadas
12. cobrança é cadastrada
13. pagamento é acompanhado

### Estados do lead
- novo
- em atendimento
- em análise
- proposta enviada
- aguardando assinatura
- contratado
- perdido

### Estados do documento
- pendente
- recebido
- validado

### Estados do caso
- aguardando documentos
- em abertura
- ativo
- aguardando cliente
- encerrado

### Estados da cobrança
- criada
- enviada
- paga
- vencida
- cancelada

---

## 5. Regras de negócio

### Leads
- Todo lead deve ter responsável.
- Todo lead deve ter etapa no funil.
- Todo lead deve ter ao menos um registro de contato após a criação.
- Lead perdido só pode voltar ao funil com reabertura manual.
- Lead só vira cliente após contrato assinado, salvo exceção autorizada por perfil de sócio.

### Propostas
- Toda proposta deve ter valor ou critério claro de cobrança.
- Toda proposta deve ter data de validade.
- Toda proposta pode estar em: rascunho, enviada, aceita, recusada ou vencida.
- Proposta aceita pode gerar contrato automaticamente.

### Contratos
- Todo contrato deve estar vinculado a um lead ou cliente.
- Caso só pode ser aberto após contrato assinado, salvo exceção autorizada com justificativa.
- Alterações relevantes devem gerar histórico.
- O conteúdo enviado ao cliente deve ficar salvo em snapshot.

### Documentos
- A lista de documentos depende do tipo de caso.
- Documento pode estar em: pendente, recebido, validado.
- Exclusão de documento deve gerar log.
- Documento sensível não pode ser baixado por usuário sem permissão.

### Casos
- Todo caso deve ter cliente, responsável, área e status.
- Caso pode ser criado automaticamente após assinatura.
- Tarefas iniciais podem ser geradas com base em um modelo por tipo de caso.

### Tarefas
- Toda tarefa deve ter responsável.
- Toda tarefa deve ter status.
- Tarefa vencida deve aparecer destacada no painel.
- Tarefas automáticas devem ser rastreáveis quanto à origem.

### Cobranças
- Toda cobrança deve ter valor, vencimento e status.
- Parcela vencida muda automaticamente para atraso.
- Só perfis autorizados podem registrar pagamento ou cancelar cobrança.
- Toda baixa manual deve gerar log.

### Perfis iniciais
- sócio
- advogado
- assistente
- financeiro

### Auditoria
Gerar log para:
- criação
- edição
- exclusão lógica
- alteração de status
- alteração de pagamento
- upload de documento
- download de documento sensível

---

## 6. Modelo de dados conceitual

### Entidades principais
- Office
- User
- Role
- Lead
- Client
- Proposal
- Contract
- DocumentRequest
- Document
- Case
- Task
- Charge
- Payment
- ActivityLog

### Relações principais
- Um Office possui muitos Users.
- Um Office possui muitos Leads.
- Um Lead pode se tornar um Client.
- Um Lead pode possuir várias Proposals.
- Um Lead pode possuir um ou mais Contracts, com um principal ativo.
- Um Client pode possuir vários Cases.
- Um Case pode possuir vários Documents.
- Um Case pode possuir várias Tasks.
- Um Case pode possuir várias Charges.
- Uma Charge pode possuir vários Payments.

### Regras estruturais do banco
- Todo dado operacional pertence a um officeId.
- Exclusões críticas devem ser preferencialmente lógicas.
- Campos de status devem usar enum controlado.
- Campos financeiros devem usar decimal, não float.
- Toda tabela operacional deve ter createdAt e updatedAt.
- Logs não devem ser apagados por usuários comuns.

---

## 7. Telas do MVP

- Login
- Painel principal
- Lista de leads
- Detalhe do lead
- Funil de atendimento
- Proposta
- Contrato
- Documentos
- Caso
- Tarefas
- Cobrança
- Configurações

### Fluxo crítico mínimo do MVP
O sistema precisa permitir, de ponta a ponta:
1. cadastrar lead
2. registrar atendimento
3. gerar proposta
4. gerar contrato
5. registrar assinatura
6. solicitar documentos
7. abrir caso
8. criar tarefas iniciais
9. registrar cobrança
10. registrar pagamento

---

## 8. Stack recomendada

### Aplicação principal
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Banco e ORM
- PostgreSQL
- Prisma ORM

### Autenticação
- Auth.js ou Clerk

### Armazenamento
- Supabase Storage ou S3 compatível

### E-mail transacional
- Resend

### Hospedagem
- Vercel para aplicação web
- PostgreSQL gerenciado para banco

### Princípios técnicos
- organizar código por domínio funcional
- separar regra de negócio de componentes de tela
- padronizar nomes e convenções
- usar validação de entrada
- manter logs e trilha de auditoria

---

## 9. Requisitos mínimos de segurança

- autenticação segura
- hash de senha adequado
- controle de acesso por perfil
- proteção de sessão
- validação de input
- upload seguro de arquivos
- logs de ações críticas
- trilha de auditoria
- segregação por escritório
- criptografia em trânsito
- política de backup
- retenção de dados

### Requisitos que devem nascer prontos
- multi-tenant por escritório
- autorização por papel
- logs de alteração
- controle de download de documentos
- exclusão lógica em dados críticos
- auditoria de pagamentos

---

## 10. Padrões de UX e UI

### Princípios
- clareza antes de beleza
- poucas ações por tela
- linguagem simples
- consistência visual
- leitura rápida
- destaque visual para pendências, atrasos e ações principais

### O sistema deve transmitir
- confiança
- profissionalismo
- ordem
- simplicidade
- controle

### O sistema deve evitar
- cores excessivas
- menus profundos demais
- telas carregadas
- linguagem informal demais
- excesso de animação

### Design system mínimo
- tipografia
- cores
- espaçamento
- botões
- inputs
- badges
- tabelas
- cards
- modais
- mensagens de erro
- loading states
- empty states

---

## 11. Backlog inicial por épicos

### Épico 1. Acesso e usuários
- login
- recuperação de senha
- papéis e permissões
- multi-tenant

### Épico 2. Leads
- criar lead
- editar lead
- listar leads
- filtrar
- registrar atendimento
- alterar etapa

### Épico 3. Funil
- etapas configuráveis
- mudança de etapa
- logs
- visão kanban

### Épico 4. Propostas
- criar
- editar
- enviar
- acompanhar status

### Épico 5. Contratos
- gerar
- enviar
- acompanhar assinatura
- armazenar snapshot

### Épico 6. Documentos
- solicitar
- receber
- validar
- registrar pendências

### Épico 7. Casos
- abrir caso
- atribuir responsável
- atualizar status

### Épico 8. Tarefas
- criar tarefas iniciais
- atribuir
- concluir
- comentar

### Épico 9. Cobrança
- criar cobrança
- registrar parcela
- registrar pagamento
- marcar vencimento

### Épico 10. Painel
- leads por etapa
- contratos assinados
- documentos pendentes
- cobranças a vencer
- cobranças vencidas

---

## 12. Critérios de aceite do MVP

O MVP estará apto para validação quando permitir, sem gambiarras:
- cadastrar lead
- mover lead no funil
- gerar proposta
- gerar contrato
- registrar assinatura
- solicitar documentos
- abrir caso
- criar tarefas iniciais
- registrar cobrança
- registrar pagamento

---

## 13. Método de trabalho com IA

### Regra principal
A IA deve trabalhar em blocos controlados, nunca no projeto inteiro de uma vez.

### Sequência recomendada
1. especificar
2. gerar
3. revisar
4. corrigir
5. testar
6. integrar

### Forma correta de pedir para a IA
Errado:
- Crie um SaaS jurídico completo.

Certo:
- Com base neste contexto, descreva a tela de detalhe do lead, com campos, ações, estados, validações e critérios de aceite.
- Agora gere a interface em Next.js + TypeScript + Tailwind + shadcn/ui.
- Agora gere o schema Prisma e a migration.
- Agora gere testes.

### Regras de uso da IA
- não deixar a IA definir produto sozinha
- revisar toda regra de negócio gerada
- pedir entregas pequenas e verificáveis
- manter um documento mestre atualizado
- não avançar sem testes mínimos do fluxo crítico
