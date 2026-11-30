# ExplicaAI

O ExplicaAI é um laboratório para praticar desenvolvimento e deploy em nuvem de diferentes componentes de uma aplicação: API, banco de dados, frontend web e aplicativo mobile. O projeto também pode ser executado localmente para desenvolver e testar as integrações.

## Componentes

- `backend/`: API em Go, na porta 8080, e configuração Docker Compose para PostgreSQL.
- `web/frontend/`: aplicação web em React e Vite.
- `web/mobile/`: aplicativo Expo e React Native.
- `infra/`: Terraform para dev (Floci) e prod (AWS), Compose da aplicação e script de deploy web. Consulte o [guia de infraestrutura](infra/README.md).

A API acessa o PostgreSQL. Os clientes web e mobile consultam a API para exibir a biblioteca de resumos; a exclusão está conectada no frontend web.

## Execução local

Requisitos: Docker com Compose, Go, Node.js e npm.

1. Inicie o banco e a API:

   ```sh
   cd backend
   docker compose up -d
   go run ./cmd
   ```

   O PostgreSQL usa a porta **5433** no computador. Para usar outra porta, defina `POSTGRES_PORT` ao iniciar o Compose e `DB_PORT` com o mesmo valor ao iniciar a API. A API também aceita `DATABASE_URL` para configurar a conexão completa.

2. Em outro terminal, inicie o frontend:

   ```sh
   cd web/frontend
   npm install
   npm run dev
   ```

   Abra o endereço informado pelo Vite. Por padrão, o frontend usa a porta 8080 no mesmo host da página; defina `VITE_API_URL` para apontar para outra API.

3. Em outro terminal, inicie o mobile:

   ```sh
   cd web/mobile
   npm install
   npm run start
   ```

   Para acessar a API a partir de um celular na mesma rede, crie `web/mobile/.env.local` com o IP do computador e reinicie o Expo:

   ```env
   EXPO_PUBLIC_API_URL=http://IP_DO_COMPUTADOR:8080
   ```

   Sem essa configuração, o aplicativo usa `http://localhost:8080`, que em um celular se refere ao próprio aparelho.

## Uso como laboratório de cloud

Cada componente pode servir para experimentar uma frente de deploy: hospedagem da API, banco gerenciado, publicação do frontend e distribuição do aplicativo mobile. Configure os clientes com a URL acessível da API e a API com a conexão ao banco do ambiente escolhido. Para uma página servida em HTTPS, use também uma URL HTTPS para a API.

O [guia de infraestrutura](infra/README.md) reúne os comandos para subir a aplicação pelo Compose de `infra/`, iniciar o Floci, criar o bucket de state e executar `plan` e `apply` em dev e prod. O ambiente dev já chama o módulo de rede; prod ainda contém apenas provider, backend e variáveis. O guia também descreve a publicação do frontend em S3 e CloudFront previamente provisionados.

## Estado atual

A listagem, consulta e exclusão de resumos estão conectadas ao PostgreSQL pela API. O processamento de áudio ainda não está implementado: o endpoint de upload responde HTTP 501, portanto ainda não é possível criar resumos pela aplicação. Os clientes de transcrição e resumo existem no backend, mas ainda precisam ser integrados ao fluxo.
