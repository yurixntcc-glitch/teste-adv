# AUTHORIZATION_MATRIX.md

## Perfis
- Sócio
- Advogado
- Assistente
- Financeiro

## Regras gerais
1. Toda permissão é limitada ao escritório do usuário.
2. Ações sensíveis devem gerar log.
3. Exclusão física não é permitida no MVP para registros críticos.

## Matriz resumida

### Escritório e configurações
- Sócio: administrar
- Advogado: visualizar
- Assistente: visualizar
- Financeiro: visualizar

### Leads
- Sócio: ver/criar/editar/alterar etapa
- Advogado: ver/criar/editar/alterar etapa
- Assistente: ver/criar/editar/alterar etapa
- Financeiro: acesso limitado quando houver cobrança

### Propostas e contratos
- Sócio: amplo
- Advogado: amplo operacional
- Assistente: operacional básico
- Financeiro: limitado

### Casos e documentos
- Sócio: amplo
- Advogado: amplo
- Assistente: operacional
- Financeiro: limitado

### Cobranças e pagamentos
- Sócio: amplo
- Advogado: visualização e criação de cobrança
- Assistente: sem registro de pagamento
- Financeiro: criação, edição e registro de pagamento

### Logs
- Sócio: ver/exportar
- Demais perfis: sem acesso amplo
