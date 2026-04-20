# 02_USER_FLOW.md

## Objetivo
Definir o fluxo principal do usuário e do processo central do MVP do JurisFlow.

## 1. Fluxo principal macro
1. um novo contato entra no escritório
2. o usuário cadastra o lead
3. o responsável faz o primeiro atendimento
4. o lead avança no funil
5. a proposta é criada
6. a proposta é enviada
7. o contrato é gerado
8. o contrato é enviado
9. a assinatura é registrada
10. o lead é convertido em cliente
11. o caso é aberto
12. a lista de documentos é solicitada
13. os documentos são recebidos e conferidos
14. tarefas iniciais são criadas
15. a cobrança é criada
16. o pagamento é registrado

## 2. Estados principais
### Lead
- novo
- em atendimento
- em análise
- proposta enviada
- aguardando assinatura
- contratado
- perdido

### Documento
- pendente
- recebido
- validado

### Caso
- aguardando documentos
- em abertura
- ativo
- aguardando cliente
- encerrado

### Cobrança
- criada
- enviada
- paga
- vencida
- cancelada

## 3. Fluxo crítico de validação do MVP
O MVP só será considerado validável se permitir:
1. criar lead
2. registrar atendimento
3. alterar etapa do lead
4. criar proposta
5. gerar contrato
6. registrar assinatura
7. converter em cliente
8. abrir caso
9. solicitar e receber documentos
10. criar tarefas
11. criar cobrança
12. registrar pagamento
