# 08_SECURITY_BASELINE.md

## Objetivo
Definir os requisitos mínimos de segurança, proteção de dados, autorização e auditoria para o MVP do JurisFlow.

## Princípio central
Segurança não é melhoria futura. É requisito de entrada, especialmente em produto voltado a escritórios de advocacia.

## Escopo mínimo do MVP
- autenticação segura
- autorização por perfil
- isolamento por escritório
- validação de entrada
- registro de ações críticas
- tratamento seguro de documentos
- proteção de sessão
- backups e rastreabilidade básica

## Requisitos mínimos
### Autenticação
- login com e-mail e senha
- armazenamento seguro de senha
- recuperação de senha com token temporário
- usuário inativo não autentica

### Autorização
- toda ação depende de usuário autenticado
- toda ação depende de verificação de papel
- toda leitura e gravação deve respeitar `officeId`

### Multi-tenant
- todo dado operacional pertence a um escritório
- consultas devem sempre filtrar por `officeId`
- não pode haver acesso cruzado entre escritórios

### Logs e auditoria
Devem gerar log:
- criação de lead
- alteração de etapa
- geração/edição de proposta
- geração/edição de contrato
- registro de assinatura
- abertura de caso
- upload e exclusão lógica de documento
- criação e alteração de cobrança
- registro e ajuste de pagamento
- desativação de usuário
