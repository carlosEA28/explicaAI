# Bucket do Terraform state

Configuração reutilizada em dev (Floci) e prod (AWS), com versionamento,
criptografia AES256 e bloqueio de acesso público. Requer Terraform >= 1.10.

Execute os comandos a partir da raiz do repositório. O bucket precisa existir
antes de inicializar o backend do ambiente. O bootstrap em `resources/s3` mantém
state local, separado pelos workspaces `dev` e `prod`; preserve esses arquivos.

## Dev

Com o Floci disponível em `http://localhost:4566`:

```sh
terraform -chdir=infra/resources/s3 init
terraform -chdir=infra/resources/s3 workspace select -or-create dev
terraform -chdir=infra/resources/s3 apply -var='floci_endpoint=http://localhost:4566'
terraform -chdir=infra/env/dev init
```

## Prod

Com as credenciais AWS de produção configuradas no ambiente:

```sh
terraform -chdir=infra/resources/s3 init
terraform -chdir=infra/resources/s3 workspace select -or-create prod
terraform -chdir=infra/resources/s3 apply
terraform -chdir=infra/env/prod init
```

Se o nome do bucket estiver ocupado na AWS, passe `-var='bucket_name=NOME_UNICO'`
no apply de prod e ajuste `bucket` em `infra/env/prod/providers.tf`.
Ao repetir um apply, selecione o workspace e utilize as mesmas variáveis.

Os ambientes usam chaves distintas e locking S3 (`use_lockfile = true`).
O bucket local no Floci é independente do bucket real na AWS.

Referências: [backend S3](https://developer.hashicorp.com/terraform/language/backend/s3)
e [Terraform com Floci](https://floci.io/floci/getting-started/terraform/).
