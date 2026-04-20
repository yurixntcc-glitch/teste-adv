# SPRINT_01_PROMPTS.md

## Objetivo
Este arquivo reúne os prompts operacionais da Sprint 1 do JurisFlow, na ordem recomendada de execução.

## Como usar
Para cada prompt:
1. anexar ou colar o `00_MASTER_CONTEXT.md`
2. anexar os documentos complementares indicados
3. pedir a saída exatamente no formato solicitado
4. revisar criticamente antes de seguir para o próximo prompt

## Regra
Não executar todos os prompts de uma vez. Trabalhar em sequência.

---

# Prompt 01. Setup do projeto

```txt
Você atuará como engenheiro de software sênior.

Quero iniciar a base técnica do projeto JurisFlow com a stack abaixo:
- Next.js com App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Prisma
- PostgreSQL

Tarefa:
gere um plano de setup inicial do projeto, com estrutura de pastas, comandos, dependências e ordem de instalação.

Entregue:
1. visão geral da estrutura
2. comandos de criação do projeto
3. dependências a instalar
4. estrutura inicial de pastas
5. scripts recomendados do package.json
6. riscos ou decisões que devo congelar agora

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
```

---

# Prompt 02. Estrutura inicial de pastas

```txt
Com base no contexto abaixo, gere a estrutura inicial de pastas do projeto JurisFlow.

Quero uma estrutura orientada por domínio, adequada para:
- autenticação
- usuários e perfis
- leads
- propostas
- contratos
- documentos
- casos
- tarefas
- cobranças
- painel

Entregue:
1. árvore de diretórios
2. explicação curta de cada pasta
3. convenções de nomes
4. quais pastas devem existir já na Sprint 1

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
```

---

# Prompt 03. Schema Prisma inicial

```txt
Com base no contexto abaixo, gere o schema Prisma inicial do JurisFlow para a Sprint 1.

Escopo da Sprint 1:
- Office
- User
- Role
- ActivityLog

Requisitos:
- usar PostgreSQL
- incluir createdAt e updatedAt
- usar officeId quando aplicável
- permitir base multi-tenant
- sugerir enums se fizer sentido
- incluir índices iniciais
- não inventar entidades fora do escopo

Entregue:
1. schema Prisma completo da Sprint 1
2. explicação das decisões
3. índices sugeridos
4. pontos de atenção

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 05_DATA_MODEL.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 04. Seed inicial

```txt
Com base no contexto abaixo, gere um script de seed inicial para o JurisFlow.

Quero:
- um escritório inicial
- perfis básicos
- um usuário administrador inicial
- estrutura pronta para evolução futura

Entregue:
1. script de seed
2. variáveis que devo parametrizar
3. observações de segurança para não deixar credenciais fixas em produção

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 05_DATA_MODEL.md]
[COLAR AUTHORIZATION_MATRIX.md]
```

---

# Prompt 05. Estratégia de autenticação

```txt
Com base no contexto abaixo, proponha a melhor estratégia de autenticação para o MVP do JurisFlow.

Contexto técnico:
- Next.js
- TypeScript
- Prisma
- PostgreSQL

Objetivo:
implementar login com e-mail e senha, proteção de rotas, logout e base para autorização por perfil.

Entregue:
1. recomendação objetiva da solução de autenticação
2. justificativa técnica
3. componentes principais da implementação
4. riscos comuns
5. ordem recomendada de implementação

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 06. Implementação do login

```txt
Com base no contexto abaixo, implemente o login do JurisFlow.

Requisitos:
- login com e-mail e senha
- validação de input
- mensagens de erro controladas
- usuário inativo não pode autenticar
- sessão deve ser criada corretamente
- não expor detalhes internos em erro

Entregue:
1. código da implementação
2. validação de input
3. fluxo resumido do login
4. observações de segurança
5. pontos de teste

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 08_SECURITY_BASELINE.md]
[COLAR 07_ARCHITECTURE.md]
```

---

# Prompt 07. Proteção de rotas

```txt
Com base no contexto abaixo, implemente a proteção de rotas autenticadas do JurisFlow.

Quero:
- rota de login pública
- rotas autenticadas protegidas
- redirecionamento adequado quando não houver sessão
- base limpa para expansão futura

Entregue:
1. código necessário
2. explicação do fluxo
3. observações sobre middleware ou outra abordagem escolhida
4. limitações da solução

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 08. Autorização base por perfil

```txt
Com base no contexto abaixo, implemente a base de autorização por perfil para o JurisFlow.

Perfis:
- sócio
- advogado
- assistente
- financeiro

Requisitos:
- função ou camada reutilizável
- verificação por papel
- erro claro para acesso negado
- estrutura pronta para uso em serviços e rotas

Entregue:
1. implementação base
2. exemplo de uso
3. recomendação de onde aplicar autorização
4. riscos se isso for centralizado de forma errada

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR AUTHORIZATION_MATRIX.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 09. Resolução do officeId e multi-tenant

```txt
Com base no contexto abaixo, implemente a estratégia base de multi-tenant do JurisFlow.

Objetivo:
garantir que todo usuário autenticado opere apenas dentro do próprio escritório.

Requisitos:
- resolver officeId a partir da sessão
- garantir filtro por officeId nas operações
- evitar acesso cruzado entre escritórios
- preparar base para reuso nos módulos futuros

Entregue:
1. abordagem recomendada
2. código base ou utilitários necessários
3. pontos onde o officeId deve ser obrigatório
4. erros comuns a evitar

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 05_DATA_MODEL.md]
[COLAR 07_ARCHITECTURE.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 10. Layout autenticado

```txt
Com base no contexto abaixo, gere o layout autenticado base do JurisFlow em Next.js + TypeScript + Tailwind + shadcn/ui.

Quero:
- menu lateral
- cabeçalho
- área principal
- visual sóbrio e profissional
- estrutura preparada para módulos futuros

Entregue:
1. layout principal
2. componentes auxiliares
3. observações de responsividade
4. pontos a refinar depois

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 03_SCREEN_SPECS.md]
[COLAR 07_ARCHITECTURE.md]
```

---

# Prompt 11. Navegação principal

```txt
Com base no contexto abaixo, implemente a navegação principal do JurisFlow.

Itens iniciais:
- dashboard
- leads
- casos
- cobranças
- configurações

Requisitos:
- destacar rota ativa
- aceitar módulos ainda vazios
- manter consistência visual

Entregue:
1. componente de navegação
2. estrutura das rotas iniciais
3. observações para expansão futura

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
```

---

# Prompt 12. Dashboard placeholder

```txt
Com base no contexto abaixo, gere a tela base do dashboard do JurisFlow para a Sprint 1.

Objetivo:
ter uma tela inicial funcional, ainda com indicadores placeholder, mas com estrutura coerente para o MVP.

Entregue:
1. código da tela
2. cards placeholder
3. estados vazios
4. observações do que será conectado depois

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 03_SCREEN_SPECS.md]
```

---

# Prompt 13. Logging base

```txt
Com base no contexto abaixo, implemente a infraestrutura base de logs de auditoria do JurisFlow.

Objetivo:
criar uma função ou service reutilizável para registrar eventos críticos.

Escopo da Sprint 1:
- log estrutural pronto
- uso inicial em autenticação e operações administrativas simples

Entregue:
1. modelagem de uso do ActivityLog
2. implementação base
3. exemplo de chamada
4. pontos em que o log será obrigatório no futuro

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 05_DATA_MODEL.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 14. Validação de input de autenticação

```txt
Com base no contexto abaixo, implemente a validação de input para autenticação do JurisFlow.

Requisitos:
- e-mail obrigatório e válido
- senha obrigatória
- mensagens de erro seguras
- código reutilizável

Entregue:
1. schema de validação
2. integração com login
3. exemplos de erro esperados

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 08_SECURITY_BASELINE.md]
```

---

# Prompt 15. Testes mínimos da Sprint 1

```txt
Com base no contexto e no código abaixo, gere os testes mínimos da Sprint 1 do JurisFlow.

Quero ao menos:
- login com sucesso
- login com credencial inválida
- login com usuário inativo
- acesso negado a rota protegida sem sessão
- bloqueio de ação sem permissão

Entregue:
1. arquivos de teste
2. cenários cobertos
3. cenários ainda não cobertos

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 08_SECURITY_BASELINE.md]
[CÓDIGO GERADO]
```

---

# Prompt 16. Revisão crítica da Sprint 1

```txt
Revise criticamente a implementação atual da Sprint 1 do JurisFlow.

Quero uma revisão com foco em:
- aderência ao contexto do produto
- clareza da arquitetura
- qualidade do código
- autenticação
- autorização
- multi-tenant
- logs
- riscos de segurança
- pontos de refatoração antes da Sprint 2

Entregue:
1. problemas encontrados
2. gravidade de cada problema
3. correções sugeridas
4. itens bloqueadores da continuidade

Contexto:
[COLAR 00_MASTER_CONTEXT.md]
[COLAR 07_ARCHITECTURE.md]
[COLAR 08_SECURITY_BASELINE.md]
[CÓDIGO OU TRECHOS PRINCIPAIS]
```

---

## Ordem exata recomendada
1. Prompt 01
2. Prompt 02
3. Prompt 03
4. Prompt 04
5. Prompt 05
6. Prompt 06
7. Prompt 07
8. Prompt 08
9. Prompt 09
10. Prompt 10
11. Prompt 11
12. Prompt 12
13. Prompt 13
14. Prompt 14
15. Prompt 15
16. Prompt 16

## Regra final
Só passar para Leads na Sprint 2 quando:
- login estiver estável
- officeId estiver íntegro
- permissões base estiverem funcionando
- layout autenticado estiver pronto
- seed e schema iniciais estiverem confiáveis
