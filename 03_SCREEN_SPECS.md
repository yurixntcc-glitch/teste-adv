# 03_SCREEN_SPECS.md

## Objetivo do documento
Este documento especifica as telas do MVP do JurisFlow, com objetivo, campos, ações, estados, validações e critérios de aceite.

---

# 1. Tela de Login

## Objetivo
Permitir acesso seguro ao sistema.

## Usuários
Todos os perfis.

## Campos
- e-mail
- senha

## Ações
- entrar
- recuperar senha

## Validações
- e-mail obrigatório e em formato válido
- senha obrigatória

## Estados
- padrão
- carregando
- erro de autenticação

## Critérios de aceite
- usuário autenticado com credenciais válidas entra no sistema
- usuário com credenciais inválidas recebe mensagem clara de erro
- botão de login indica carregamento durante autenticação

---

# 2. Tela de Painel Principal

## Objetivo
Oferecer visão rápida da operação do escritório.

## Informações exibidas
- número de novos leads
- leads em atendimento
- propostas enviadas
- contratos assinados
- documentos pendentes
- cobranças a vencer
- cobranças vencidas
- tarefas vencidas

## Ações
- abrir lista de leads
- abrir cobrança vencida
- abrir tarefa pendente
- abrir caso relacionado

## Estados
- carregando
- com dados
- sem dados
- erro

## Critérios de aceite
- o usuário visualiza apenas informações do próprio escritório
- dados críticos são visíveis em até um clique
- cartões e listas respeitam permissões do perfil

---

# 3. Tela de Lista de Leads

## Objetivo
Organizar todos os interessados do escritório.

## Campos exibidos por linha
- nome
- telefone
- e-mail
- área
- origem
- responsável
- status
- data do último contato

## Ações
- criar lead
- filtrar por status
- filtrar por responsável
- filtrar por área
- pesquisar por nome, telefone ou e-mail
- abrir detalhe do lead
- alterar etapa do lead

## Validações
- pesquisa deve aceitar trechos do nome
- filtros devem combinar entre si

## Estados
- carregando
- lista com resultados
- lista vazia
- erro

## Critérios de aceite
- usuário consegue localizar lead por nome, telefone ou e-mail
- filtros atualizam a lista corretamente
- alteração de etapa respeita regras de negócio

---

# 4. Tela de Cadastro de Lead

## Objetivo
Registrar um novo interessado no sistema.

## Campos obrigatórios
- nome
- telefone ou e-mail
- área
- responsável
- status inicial

## Campos opcionais
- origem
- observações
- empresa
- cidade

## Ações
- salvar lead
- salvar e abrir detalhe
- cancelar

## Validações
- nome obrigatório
- ao menos um meio de contato obrigatório
- área obrigatória
- responsável obrigatório
- status inicial obrigatório

## Estados
- edição
- salvando
- salvo com sucesso
- erro de validação
- erro de gravação

## Critérios de aceite
- sistema impede cadastro sem nome
- sistema impede cadastro sem telefone e sem e-mail ao mesmo tempo
- lead salvo aparece imediatamente na lista
- criação do lead gera log

---

# 5. Tela de Detalhe do Lead

## Objetivo
Concentrar todo o atendimento inicial e a evolução do possível cliente.

## Blocos da tela
- dados principais
- histórico de atendimento
- observações
- propostas
- contratos
- documentos solicitados
- próximas ações

## Campos principais
- nome
- telefone
- e-mail
- área
- origem
- responsável
- status
- observações gerais

## Ações
- editar dados do lead
- registrar atendimento
- mudar etapa
- gerar proposta
- gerar contrato
- solicitar documentos
- converter em cliente
- marcar como perdido
- reabrir lead perdido, se autorizado

## Regras
- converter em cliente apenas após contrato assinado, salvo exceção autorizada
- lead perdido só pode ser reaberto manualmente

## Estados
- carregando
- visualização normal
- edição
- salvando
- erro

## Critérios de aceite
- o usuário consegue ver histórico completo do lead
- mudança de status gera log
- ações críticas respeitam permissão do perfil
- lead convertido passa a cliente com vínculo preservado

---

# 6. Tela de Funil de Atendimento

## Objetivo
Mostrar visualmente em que etapa cada lead está.

## Colunas padrão
- novo
- em atendimento
- em análise
- proposta enviada
- aguardando assinatura
- contratado
- perdido

## Ações
- arrastar lead entre colunas
- abrir detalhe do lead
- filtrar por responsável
- filtrar por área

## Regras
- lead perdido não retorna ao funil por arraste simples
- mudança para contratado depende de regra de negócio

## Estados
- carregando
- com dados
- sem dados
- erro

## Critérios de aceite
- arraste altera a etapa corretamente
- regras inválidas impedem mudança de etapa
- mudança de etapa gera log

---

# 7. Tela de Proposta

## Objetivo
Formalizar a proposta comercial do escritório.

## Campos obrigatórios
- lead vinculado
- título
- valor ou critério de valor
- forma de cobrança
- validade

## Campos opcionais
- observações
- responsável
- anexos

## Ações
- salvar rascunho
- editar
- enviar proposta
- cancelar proposta
- converter proposta em contrato

## Estados da proposta
- rascunho
- enviada
- aceita
- recusada
- vencida

## Validações
- proposta não pode ser enviada sem lead vinculado
- proposta não pode ser enviada sem validade
- proposta deve ter valor ou critério objetivo de cobrança

## Critérios de aceite
- proposta salva permanece vinculada ao lead
- proposta enviada registra data de envio
- proposta aceita pode gerar contrato
- alterações relevantes geram log

---

# 8. Tela de Contrato

## Objetivo
Formalizar juridicamente a contratação.

## Campos obrigatórios
- lead ou cliente vinculado
- título
- conteúdo do contrato
- forma de pagamento
- partes envolvidas

## Campos opcionais
- observações internas
- anexos

## Ações
- gerar contrato
- editar antes do envio
- enviar para assinatura
- registrar assinatura
- cancelar contrato

## Estados do contrato
- rascunho
- enviado
- assinado
- cancelado

## Regras
- abrir caso apenas após contrato assinado, salvo exceção autorizada
- conteúdo enviado deve ser salvo como snapshot

## Critérios de aceite
- contrato não pode ser enviado sem vínculo com lead ou cliente
- contrato assinado registra data e hora
- toda alteração relevante gera histórico

---

# 9. Tela de Documentos

## Objetivo
Solicitar, receber e organizar a documentação inicial.

## Blocos
- documentos exigidos
- documentos recebidos
- documentos pendentes
- observações
- responsável pela conferência

## Campos por item
- título do documento
- descrição
- status
- data de solicitação
- data de envio
- observação

## Ações
- solicitar documento
- reenviar solicitação
- marcar como recebido
- marcar como validado
- apontar pendência
- excluir documento, se autorizado

## Estados do documento
- pendente
- recebido
- validado

## Regras
- lista de documentos depende do tipo de caso
- exclusão de documento gera log
- download de documento sensível depende de permissão

## Critérios de aceite
- usuário consegue saber claramente o que falta receber
- mudança de status do documento fica registrada
- documentos ficam vinculados ao caso correto

---

# 10. Tela de Caso

## Objetivo
Transformar contratação em operação organizada.

## Campos obrigatórios
- cliente
- área
- responsável
- status
- título do caso

## Campos opcionais
- resumo
- observações internas
- documentos vinculados
- cobranças vinculadas

## Ações
- abrir caso
- editar caso
- mudar status
- criar tarefa
- vincular cobrança

## Regras
- caso só pode ser aberto após contrato assinado, salvo exceção autorizada
- caso deve pertencer a um cliente

## Estados
- aguardando documentos
- em abertura
- ativo
- aguardando cliente
- encerrado

## Critérios de aceite
- sistema impede abertura de caso sem cliente
- sistema impede abertura fora das regras, salvo permissão específica
- abertura do caso pode gerar tarefas iniciais automaticamente

---

# 11. Tela de Tarefas

## Objetivo
Organizar a execução interna do trabalho.

## Campos obrigatórios
- título
- responsável
- status

## Campos opcionais
- descrição
- prioridade
- prazo
- vínculo com caso

## Ações
- criar tarefa
- editar tarefa
- concluir tarefa
- reatribuir responsável
- comentar

## Estados
- aberta
- em andamento
- concluída
- vencida

## Regras
- toda tarefa deve ter responsável
- tarefa vencida deve aparecer destacada no painel
- tarefas automáticas devem guardar origem

## Critérios de aceite
- tarefa criada aparece vinculada ao caso correto, quando aplicável
- tarefa vencida é destacada visualmente
- conclusão da tarefa gera log

---

# 12. Tela de Cobrança

## Objetivo
Controlar o que o escritório tem a receber.

## Campos obrigatórios
- caso vinculado
- título
- valor
- vencimento
- status

## Campos opcionais
- número da parcela
- observações
- forma de pagamento

## Ações
- criar cobrança
- editar cobrança
- registrar pagamento
- marcar atraso
- cancelar cobrança
- reenviar cobrança

## Estados
- criada
- enviada
- paga
- vencida
- cancelada

## Regras
- parcela vencida muda para atraso automaticamente
- só perfil autorizado pode registrar pagamento ou cancelar cobrança
- toda baixa manual gera log

## Critérios de aceite
- sistema calcula corretamente cobranças vencidas
- pagamento registrado altera status da cobrança
- histórico financeiro fica rastreável

---

# 13. Tela de Configurações

## Objetivo
Permitir parametrização do escritório.

## Blocos
- usuários
- perfis
- áreas do direito
- etapas do funil
- modelos de proposta
- modelos de contrato
- listas de documentos por tipo de caso

## Ações
- criar
- editar
- ativar
- desativar

## Regras
- apenas perfis autorizados acessam configurações críticas
- alterações estruturais devem gerar log

## Critérios de aceite
- usuário sem permissão não acessa áreas restritas
- parametrizações novas refletem nos fluxos operacionais

---

# 14. Critérios gerais de interface

## Padrões obrigatórios
- linguagem simples
- ação principal visível
- feedback de erro e sucesso claro
- estados de carregamento e vazio bem definidos
- consistência entre tabelas, formulários e badges

## O sistema deve transmitir
- confiança
- profissionalismo
- ordem
- simplicidade

## O sistema deve evitar
- excesso de texto técnico
- telas carregadas
- cores excessivas
- menus profundos

---

# 15. Critérios gerais de aceite do MVP

O MVP só pode ser validado se permitir de ponta a ponta:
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
