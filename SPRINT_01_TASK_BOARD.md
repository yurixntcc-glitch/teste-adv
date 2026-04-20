# SPRINT_01_TASK_BOARD.md

## Objetivo da Sprint 1
Criar a base técnica do JurisFlow com autenticação, estrutura inicial multi-tenant, layout base e fundações do projeto, sem ainda entrar nos módulos de negócio principais.

## Resultado esperado ao final da sprint
Ao final da Sprint 1, deve ser possível:
- subir a aplicação localmente
- acessar a tela de login
- autenticar usuário
- identificar o escritório do usuário autenticado
- navegar pelo layout base do dashboard
- aplicar autorização mínima por perfil
- registrar a estrutura inicial de banco e pastas

## Escopo da Sprint 1
### Inclui
- setup do projeto
- configuração da stack
- modelagem inicial do banco
- autenticação
- autorização mínima
- multi-tenant básico por escritório
- layout base
- navegação principal
- observabilidade mínima
- seed inicial

### Não inclui
- leads
- funil
- propostas
- contratos
- documentos
- casos
- tarefas
- cobrança
- indicadores reais de negócio

---

## Quadro de tarefas

## Bloco A. Setup do projeto

### Tarefa S1-001
**Título:** criar projeto base em Next.js com TypeScript  
**Prioridade:** P0  
**Responsável sugerido:** desenvolvimento  
**Critérios de aceite:**
- projeto criado com App Router
- TypeScript ativo
- estrutura inicial de pastas criada
- aplicação sobe localmente sem erro

### Tarefa S1-002
**Título:** configurar Tailwind CSS e shadcn/ui  
**Prioridade:** P0  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- Tailwind funcional
- componentes base do shadcn/ui disponíveis
- tema visual inicial definido

### Tarefa S1-003
**Título:** configurar lint, formatação e convenções de código  
**Prioridade:** P1  
**Responsável sugerido:** desenvolvimento  
**Critérios de aceite:**
- lint executa sem erro
- formatter padronizado
- scripts documentados no package.json

---

## Bloco B. Banco e Prisma

### Tarefa S1-004
**Título:** configurar PostgreSQL e Prisma  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- conexão com banco funcionando
- Prisma inicializado
- migration inicial criada

### Tarefa S1-005
**Título:** criar schema inicial com Office, User, Role e ActivityLog  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- entidades criadas no schema
- relações básicas funcionando
- timestamps presentes
- officeId definido onde aplicável

### Tarefa S1-006
**Título:** criar seed inicial do sistema  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- escritório inicial criado
- usuário administrador inicial criado
- perfis básicos criados
- seed reproduzível

---

## Bloco C. Autenticação

### Tarefa S1-007
**Título:** implementar login com e-mail e senha  
**Prioridade:** P0  
**Responsável sugerido:** backend/front-end  
**Critérios de aceite:**
- usuário válido autentica
- usuário inválido recebe erro controlado
- usuário inativo não autentica

### Tarefa S1-008
**Título:** implementar proteção de rotas autenticadas  
**Prioridade:** P0  
**Responsável sugerido:** backend/front-end  
**Critérios de aceite:**
- rotas privadas exigem autenticação
- rota pública de login permanece acessível
- sessão inválida redireciona corretamente

### Tarefa S1-009
**Título:** implementar logout  
**Prioridade:** P0  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- logout encerra sessão
- usuário não acessa rota privada após logout

---

## Bloco D. Autorização e multi-tenant

### Tarefa S1-010
**Título:** implementar resolução do escritório do usuário autenticado  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- cada usuário autenticado possui officeId resolvido
- contexto do escritório fica disponível para regras posteriores

### Tarefa S1-011
**Título:** implementar autorização mínima por perfil  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- sistema reconhece papel do usuário
- há função ou middleware base de autorização
- ações sem permissão são bloqueadas

### Tarefa S1-012
**Título:** impedir acesso cruzado entre escritórios  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- consultas e mutações respeitam officeId
- tentativa de acesso externo ao tenant falha

---

## Bloco E. Layout e navegação

### Tarefa S1-013
**Título:** criar layout base autenticado  
**Prioridade:** P0  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- menu lateral criado
- cabeçalho criado
- área de conteúdo criada
- layout responsivo básico

### Tarefa S1-014
**Título:** criar navegação principal do sistema  
**Prioridade:** P0  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- links para dashboard, leads, casos, cobranças e configurações
- itens podem estar vazios, mas navegação deve existir

### Tarefa S1-015
**Título:** criar tela base do dashboard  
**Prioridade:** P1  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- tela mostra cards placeholder
- layout visual segue padrão do produto
- estados vazios estão tratados

---

## Bloco F. Logging e segurança mínima

### Tarefa S1-016
**Título:** criar infraestrutura base de logs de auditoria  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- estrutura ActivityLog funcional
- eventos de login e logout podem ser registrados, se adotado
- utilitário de log reutilizável criado

### Tarefa S1-017
**Título:** configurar variáveis de ambiente e secrets locais  
**Prioridade:** P0  
**Responsável sugerido:** desenvolvimento  
**Critérios de aceite:**
- arquivo de exemplo documentado
- app falha de forma segura se faltar segredo crítico

### Tarefa S1-018
**Título:** aplicar validação mínima de input em autenticação  
**Prioridade:** P0  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- login valida campos obrigatórios
- mensagens de erro não expõem detalhes internos

---

## Bloco G. Qualidade e preparação futura

### Tarefa S1-019
**Título:** criar componentes compartilhados base  
**Prioridade:** P1  
**Responsável sugerido:** front-end  
**Critérios de aceite:**
- button, input, card, badge e page header disponíveis
- componentes seguem padrão visual básico

### Tarefa S1-020
**Título:** documentar comandos e setup do projeto  
**Prioridade:** P1  
**Responsável sugerido:** desenvolvimento  
**Critérios de aceite:**
- README técnico inicial criado
- comandos de rodar, migrar e seed documentados

### Tarefa S1-021
**Título:** criar testes mínimos da autenticação  
**Prioridade:** P1  
**Responsável sugerido:** backend  
**Critérios de aceite:**
- casos básicos de login cobertos
- caso de usuário inativo coberto
- caso de credencial inválida coberto

---

## Dependências da Sprint 1
- `07_ARCHITECTURE.md`
- `05_DATA_MODEL.md`
- `AUTHORIZATION_MATRIX.md`
- `08_SECURITY_BASELINE.md`

## Critérios de pronto da sprint
A Sprint 1 será considerada pronta quando:
- autenticação estiver funcional
- autorização mínima por perfil existir
- multi-tenant básico estiver implementado
- layout base autenticado existir
- schema inicial, migration e seed estiverem criados
- setup local estiver documentado

## Riscos da Sprint 1
- exagerar na modelagem antes da hora
- complicar autenticação demais
- misturar regra de negócio com setup técnico
- negligenciar multi-tenant desde o início

## Decisão de escopo
Se houver pressão de prazo, manter:
- setup
- autenticação
- multi-tenant
- autorização mínima
- layout base

E adiar:
- testes mais amplos
- refinamento visual
- placeholders mais completos
