# BellaGata
Projeto de TCC desenvolvido para a empresa BellaGata como o intuito de solucionar o problema da empresa. Problema esse que era a necessidade de um site para ajudar na separação de produtos e nos registros de serviços da BellaGata. Projeto esse desenvolvido no Frontend(Vue3 + Vite) e no Backend(Node + Express + MySQL). trabalho realizado pela equipe de Luis Guilherme Farias dos Santos, Victor Hugo Cardoso Batista, Pedro Victor Bahia Pinheiro, Pedro Yuri de Araujo Santo e Yasmin Nunes Andrade.

# Requisitos

-Node.js 18 ou superior e npm.
-MySQL 8+ ou MariaDB 10.6+ disponível na porta `3306` (ou conforme `DB_HOST` / `DB_PORT` do `Backend/.env`).

#Scripts da Raiz(BellaGata/)

A partir da pasta BellaGata/, você pode executar os principais comandos diretamente:

- `npm run db:setup` — cria/atualiza as tabelas e dados iniciais do catálogo no banco configurado em Backend/.env.
- `npm run admin:create` — cria o primeiro administrador a partir de ADMIN_NOME, ADMIN_EMAIL e ADMIN_SENHA no Backend/.env.
- `npm run dev:backend` — inicia a API em http://localhost:3000 com --watch.
- `npm run dev:frontend` — inicia o servidor de desenvolvimento Vite em http://localhost:5173.
- `npm run test:frontend` — executa os testes unitários do frontend.
- `npm run build:frontend` — gera o build de produção do frontend em Frontend/dist.

# Configuração Local

## 1. Instalar e iniciar o MySQL / MariaDB no Windows (caso não esteja como serviço)

Se você ainda não tem um serviço MySQL/MariaDB rodando localmente:

### 1. Via MySQL Installer / MariaDB MSI (recomendado para uso diário):
  - Instale o MySQL Community Server ou MariaDB Server incluindo o serviço do Windows (ex.: `MySQL80` ou `MariaDB`).
  - Verifique/inicie o serviço pelo PowerShell (como Administrador):
  ```
  Get-Service *mysql*, *maria*
  Start-Service MySQL80   # ou Start-Service MariaDB
  ```

### 2. Ou via servidor portátil / XAMPP / Laragon:
- Caso utilize XAMPP/Laragon ou uma distribuição ZIP do MariaDB/MySQL, inicie o daemon (`mysqld.exe` ou `mariadbd.exe`) na porta `3306` antes de subir o Backend.

### 3. Crie o banco de dados `bellagata`:
```
CREATE DATABASE IF NOT EXISTS bellagata CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
### 4. Confira se `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_NAME` em `Backend/.env` correspondem às credenciais do seu servidor local.
   
## 2. Banco e API (Backend)
- No terminal, a partir da pasta `BellaGata/`:

`cd Backend
npm ci
cd ..
npm run db:setup
npm run dev:backend`

- A API inicia em `http://localhost:3000`. Para criar o primeiro administrador, configure temporariamente `ADMIN_SENHA` em Backend/.env (além de `ADMIN_NOME` e `ADMIN_EMAIL`), execute `npm run admin:create` e remova `ADMIN_SENHA` do .env após a criação.

## 3. Frontend (Frontend)
- Em outro terminal, instale as dependências do frontend (caso ainda não tenha instalado), confira `Frontend/.env` (`VITE_API_URL=http://localhost:3000`) e inicie o Vite:

`cd Frontend
npm ci
cd ..
npm run dev:frontend`

- O Vite inicia em `http://localhost:5173` (e o preview em `http://localhost:4173`). O CORS do Backend já aceita `FRONTEND_ORIGIN`, `http://localhost:5173`, `http://127.0.0.1:5173`, `http://localhost:4173` e `http://127.0.0.1:4173`.

### Mercado Pago (Checkout Pro)

- O checkout integrado exige `MP_ACCESS_TOKEN` e `MP_WEBHOOK_SECRET` no `Backend/.env`, além de `MP_FRONTEND_URL` (origem pública do site) e `MP_NOTIFICATION_URL` (URL pública completa da API terminando em /webhooks/mercadopago). Para testar localmente, use credenciais de teste e túneis `HTTPS` para expor o site e a API. Cadastre no painel do Mercado Pago exatamente o endereço de webhook informado em `MP_NOTIFICATION_URL`. Não use localhost nesses endereços e nunca envie as credenciais ao frontend.

### Recuperação de senha (Esqueci minha senha)

- O fluxo unificado atende clientes e equipe via POST `/auth/esqueci-senha` e POST `/auth/redefinir-senha`, com tabela recuperacao_senha criada por `npm run db:setup` (ou `npm --prefix Backend run db:migrate`).

- Modo local (sem SMTP configurado): quando `SMTP_HOST, SMTP_USER` e `SMTP_PASS` estão vazios no `Backend/.env` e `NODE_ENV !== "production"` com `PASSWORD_RESET_DEV_PREVIEW=true`, o servidor imprime o código de 6 dígitos e o link no console e retorna modoLocal: true com codigoDesenvolvimento na resposta para facilitar testes locais.

- Modo SMTP (produção ou homologação): preencha `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` e `SMTP_FROM` no `Backend/.env` para enviar o código de 6 dígitos e o link `/#/redefinir-senha?token=...` por e-mail via nodemailer.

- Em produção, defina `NODE_ENV=production` ou `PASSWORD_RESET_DEV_PREVIEW=false` para nunca expor códigos na resposta HTTP.

# Estado Atual e Limites

- O Checkout Pro cria uma cobrança pelo Mercado Pago e atualiza o pedido por webhook. A homologação ainda depende das credenciais e `URLs HTTPS` configuradas no ambiente.
- O frete não é calculado online; entrega abaixo do limite de frete grátis fica bloqueada até a loja informar o valor. Retirada e entrega com frete grátis podem seguir para pagamento.
- Endereço, horários, canais oficiais, políticas comerciais e informações dos serviços devem ser confirmados e preenchidos pela loja antes da publicação.
- A integração depende de API e MySQL disponíveis. A execução do frontend sozinha não habilita cadastro, pedidos, catálogo remoto ou agenda.

# Estrutura

- `Frontend/package.json`: scripts de desenvolvimento, testes unitários e build do frontend (Vue 3 + Vite).
- `Backend/app.js` e `Backend/routers/`: API REST (Express), segurança HTTP, autenticação JWT e webhook do Mercado Pago.
- `Backend/schema.sql` e `Backend/migrations/`: estrutura e evolução do banco MySQL.
- Não coloque credenciais, chaves ou arquivos `.env` em arquivos públicos ou no controle de versão.
