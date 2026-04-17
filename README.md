# ExplicAI

API em Go para receber audios de reunioes, transcrever com IA e gerar resumos.

## Tech Stack

- Go 1.22+
- Echo (HTTP API)
- Viper (configuracao)
- Resty (clientes HTTP)
- PostgreSQL
- Docker e Docker Compose
- OpenAI (Whisper + Chat Completions)
- Scalar + OpenAPI (documentacao)
- Testify + Testcontainers (testes)

## Endpoints

- `POST /upload`
- `GET /summaries`
- `GET /summaries/{externalId}`
- `DELETE /summaries/{externalId}`

## Como rodar localmente

1. Suba o banco:

```bash
docker compose up -d
```

2. Crie o arquivo `.env` na raiz:

```env
OPENAI_API_KEY=sua_chave_openai
```

3. Rode a API:

```bash
go run cmd/main.go
```

## Documentacao da API

- Scalar UI: `http://localhost:8080/docs`
- OpenAPI: `http://localhost:8080/openapi.yaml`
