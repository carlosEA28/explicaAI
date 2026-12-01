# ExplicAI Cloud Lab — infraestrutura

Guia para executar a aplicação localmente, iniciar o Floci e usar o Terraform em
`dev` e `prod`. Execute os comandos **a partir da raiz do repositório**, salvo
quando indicado.

## Requisitos

- Docker Engine 23 ou superior, com Docker Compose v2.
- Terraform >= 1.10.0; o projeto fixa o provider AWS em `6.74.0`.
- AWS CLI v2 para verificar o Floci e autenticar na AWS.
- Node.js e npm compatíveis com os projetos web/mobile.
- Para `prod`, credenciais AWS com acesso aos recursos e ao bucket de state.

## Estrutura e estado atual

| Caminho | Finalidade |
| --- | --- |
| `infra/compose.yaml` | API Go e PostgreSQL locais |
| `infra/.env.example` | Exemplo de configuração do Compose e do deploy web |
| `infra/resources/s3` | Bootstrap do bucket de state; usa state local e workspaces `dev` e `prod` |
| `infra/resources/vpc` | Rede com seis subnets, duas AZs, um NAT compartilhado, um IGW e três Route Tables |
| `infra/resources/security` | Security Groups do ALB, ECS e PostgreSQL |
| `infra/resources/storage` | Buckets privados de frontend, APKs e mídia das aplicações |
| `infra/env/dev` | Provider S3/EC2 apontando para o Floci e chamadas dos módulos VPC, security e storage |
| `infra/env/prod` | Provider e backend AWS e chamadas dos mesmos módulos VPC, security e storage |
| `infra/deploy-web.sh` | Publicação do frontend em S3 e invalidação do CloudFront já existentes |

Os dois ambientes usam `us-east-1`, tags globais `IaC` e `Environment`, e chaves
de state distintas. A aplicação local funciona independentemente do Terraform:
criar a rede no Floci não publica a API nem o frontend.

O módulo `security` recebe `module.vpc.vpc_id` e herda as tags dinâmicas do
provider. Os ambientes expõem `sg_alb_id`, `sg_ecs_id` e `sg_db_id`:

- `sg-alb`: entrada TCP 80 da prefix list gerenciada do CloudFront; saída TCP 8080 para `sg-ecs`.
- `sg-ecs`: entrada TCP 8080 de `sg-alb`; saída TCP 5432 para `sg-db` e TCP 443 para `0.0.0.0/0`, incluindo destinos externos via NAT.
- `sg-db`: entrada TCP 5432 de `sg-ecs`, sem regras de saída. As respostas são permitidas pelo comportamento stateful dos SGs.

A origem HTTP do ALB usa `com.amazonaws.global.cloudfront.origin-facing`,
consultada pelo nome em cada ambiente. A [AWS permite essa prefix list antes da
criação do VPC Origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html).
O SG `CloudFront-VPCOrigins-Service-SG`, mais restritivo, só pode ser referenciado
depois que o CloudFront o criar. A [documentação do Floci](https://floci.io/floci/services/ec2/#prefix-lists)
descreve suporte à lista e às regras com essa origem; a lista está incluída na
[versão 2.6.0](https://github.com/floci-io/floci/releases/tag/2.6.0).

Este módulo cria somente SGs e suas regras. A associação aos futuros ALB, ECS e
RDS deve usar os outputs. Subnets privadas e `publicly_accessible = false` no
futuro RDS complementam a restrição de acesso do banco.

O módulo `storage` cria `explicai-frontend-<ambiente>-<sufixo>`,
`explicai-mobile-<ambiente>-<sufixo>` e `explicai-media-<ambiente>-<sufixo>`.
O provider gera nomes únicos e os preserva no state. Todos têm bloqueio público,
ACLs desabilitadas, criptografia AES256 e versionamento. O bucket de state
continua exclusivamente no bootstrap `resources/s3`.

O output `storage_buckets` contém nome, ARN e domínio regional por finalidade.
Para dispensar mídia, defina `create_media_bucket = false` no `terraform.tfvars`
do ambiente. O padrão cria os três buckets. Veja decisões, testes e consulta dos
outputs no [README de Storage](resources/storage/README.md).

## 1. Subir a aplicação local

Na primeira execução, copie o exemplo se `infra/.env` ainda não existir:

```sh
cp infra/.env.example infra/.env
```

Ajuste as variáveis em `infra/.env` antes de criar o banco. Depois:

```sh
docker compose --env-file infra/.env -f infra/compose.yaml up -d --build --wait
docker compose --env-file infra/.env -f infra/compose.yaml ps
curl --fail http://localhost:8080/health
```

A API fica em `http://localhost:8080`. Se alterar `API_PORT` no `.env`, ajuste a
URL acima e a configuração dos clientes. O PostgreSQL fica acessível à API na
rede interna do Compose. As migrations são executadas pela aplicação.

Em outro terminal, também na raiz, inicie o frontend:

```sh
npm --prefix web/frontend ci
npm --prefix web/frontend run dev
```

Abra o endereço exibido pelo Vite. O frontend usa a API na porta 8080 do mesmo
host por padrão. Para outra URL:

```sh
VITE_API_URL=http://localhost:8080 npm --prefix web/frontend run dev
```

Para executar o mobile, consulte o [README principal](../README.md#execução-local).
Não inicie simultaneamente outra API na mesma porta pelos comandos de `backend/`.

Logs e encerramento da aplicação:

```sh
docker compose --env-file infra/.env -f infra/compose.yaml logs -f api db
docker compose --env-file infra/.env -f infra/compose.yaml down
```

O `down` preserva o volume do PostgreSQL. Evite `down -v` se quiser manter os dados.

## 2. Subir o Floci

O Compose da aplicação não inclui o Floci. Para uma instalação nova, inicie um
container separado, com endpoint local e armazenamento persistente:

```sh
docker run -d --name explicaai-floci \
  --restart unless-stopped \
  -p 127.0.0.1:4566:4566 \
  -e FLOCI_STORAGE_MODE=persistent \
  -e FLOCI_STORAGE_PERSISTENT_PATH=/app/data \
  -v explicaai-floci-data:/app/data \
  floci/floci:2.6.0
```

Se esse container já existir e estiver parado, use `docker start explicaai-floci`
em vez de repetir o `docker run`. Se já houver outro Floci em `localhost:4566`,
utilize a instância existente.

Confira os logs e consulte as AZs pelo endpoint EC2:

```sh
docker logs --tail 50 explicaai-floci
AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_SESSION_TOKEN='' \
  aws --endpoint-url http://localhost:4566 --region us-east-1 \
  ec2 describe-availability-zones
```

Espere a consulta funcionar antes do Terraform. As credenciais `test` acima valem
apenas para esse comando; não precisam ser exportadas para o terminal.

O volume e o modo persistente mantêm os recursos emulados e o state S3 após
reiniciar o container. Referências oficiais: [instalação do Floci](https://floci.io/floci/getting-started/installation/),
[persistência](https://floci.io/floci/configuration/storage/) e
[integração com Terraform](https://floci.io/floci/getting-started/terraform/).

## 3. Terraform dev — Floci

### Criar o bucket de state

O bucket precisa existir antes do `init` do ambiente. O bootstrap usa state local,
separado por workspace:

```sh
terraform -chdir=infra/resources/s3 init
terraform -chdir=infra/resources/s3 workspace select -or-create dev
terraform -chdir=infra/resources/s3 validate
terraform -chdir=infra/resources/s3 plan -var='floci_endpoint=http://localhost:4566'
terraform -chdir=infra/resources/s3 apply -var='floci_endpoint=http://localhost:4566'
```

Revise o plano e confirme com `yes` no `apply`. Preserve o state local em
`infra/resources/s3/terraform.tfstate.d/dev/`; ele controla o bucket do backend.
Ao repetir o bootstrap, selecione sempre o workspace `dev` e informe o endpoint.

### Criar ou atualizar a infraestrutura

```sh
terraform -chdir=infra/env/dev init
terraform -chdir=infra/env/dev validate
terraform -chdir=infra/env/dev plan
terraform -chdir=infra/env/dev apply
terraform -chdir=infra/env/dev output
```

O backend usa o bucket `terraform-explica-ai-backend` no Floci, com chave
`infra/env/dev/terraform.tfstate` e locking S3. O ambiente usa o workspace
`default`; a separação entre ambientes já é feita pelos diretórios e pelas chaves.

O CIDR padrão é `10.0.0.0/16`, dividido em seis subnets `/24` sem sobreposição.
Para personalizar, crie `infra/env/dev/terraform.tfvars`, por exemplo:

```hcl
explica-ai-vpc-cidr-block = "10.1.0.0/16"
```

O módulo aceita CIDRs IPv4 de `/16` a `/20`, pois acrescenta 8 bits ao prefixo
das subnets. O arquivo é carregado automaticamente pelos comandos acima.
Alterar CIDR ou AZ de recursos existentes pode provocar substituições; confira
o plano antes de confirmar.

## 4. Terraform prod — AWS

**Estado atual:** `infra/env/prod` chama os módulos de rede, security e storage.
O fluxo abaixo provisiona a rede, os Security Groups e os buckets privados; ainda não publica a
aplicação. Se houver recursos em um state preexistente sem os
respectivos blocos na configuração, o plano pode propor removê-los: nesse caso,
não confirme o `apply` sem corrigir a configuração.

### Autenticar e conferir a conta

Use um terminal separado do desenvolvimento local, sem credenciais `test`,
`TF_VAR_floci_endpoint` ou overrides de endpoint AWS. Substitua o nome do perfil
pelo seu perfil configurado:

```sh
export AWS_PROFILE=explicaai-prod
aws sso login --profile "$AWS_PROFILE"
aws sts get-caller-identity --region us-east-1
```

O `aws sso login` se aplica a perfis SSO. Para outro método, configure as
credenciais pelo mecanismo da sua conta e execute a mesma verificação de identidade.

### Criar o bucket de state real

```sh
terraform -chdir=infra/resources/s3 init
terraform -chdir=infra/resources/s3 workspace select -or-create prod
terraform -chdir=infra/resources/s3 validate
terraform -chdir=infra/resources/s3 plan
terraform -chdir=infra/resources/s3 apply
```

Aqui `floci_endpoint` permanece `null` por padrão: o provider acessa a AWS real.
Preserve o state em `infra/resources/s3/terraform.tfstate.d/prod/`. Não use o
workspace `dev` para esse bootstrap.

O nome padrão do bucket é `terraform-explica-ai-backend` e precisa estar
disponível globalmente. Se necessário, informe `-var='bucket_name=NOME_UNICO'`
no `plan` e no `apply` do bootstrap e ajuste `bucket` em
`infra/env/prod/providers.tf` antes do `init`. Use o mesmo nome nas próximas
execuções. Mais detalhes no [README do bootstrap S3](resources/s3/README.md).

### Inicializar, revisar e aplicar o ambiente

```sh
terraform -chdir=infra/env/prod init
terraform -chdir=infra/env/prod validate
terraform -chdir=infra/env/prod plan
terraform -chdir=infra/env/prod apply
```

Confirme com `yes` somente após revisar as alterações na conta correta.
O backend usa a chave `infra/env/prod/terraform.tfstate`, com locking S3.
Mantenha o workspace `default` nesse diretório. Os recursos efetivamente
provisionados na AWS podem gerar custos.

## 5. Publicar o frontend na AWS

Esta etapa requer um bucket de frontend e uma distribuição CloudFront já
provisionados; o bucket de state não deve ser usado para hospedar o site.
O script espera CloudFront com origem S3, fallback da SPA e `/api/*` apontando
para a API, conforme os comentários em [deploy-web.sh](deploy-web.sh).

Com as credenciais AWS corretas no terminal:

```sh
BUCKET=seu-bucket-frontend \
DISTRIBUTION_ID=SEU_ID_CLOUDFRONT \
VITE_API_URL=/api \
  bash infra/deploy-web.sh
```

O script instala as dependências, gera o build, sincroniza os arquivos com S3
e invalida o cache. A sincronização usa `--delete`: arquivos que não estiverem
no build serão removidos do bucket de destino. As variáveis de `infra/.env`
não são carregadas automaticamente por esse script.

## 6. Verificações e encerramento

Formatação e validação, após inicializar os ambientes:

```sh
terraform fmt -check -recursive infra
terraform -chdir=infra/env/dev validate
terraform -chdir=infra/env/prod validate
```

Para parar e retomar o Floci sem remover seu volume:

```sh
docker stop explicaai-floci
docker start explicaai-floci
```

Para remover a infraestrutura emulada do ambiente, com o Floci em execução:

```sh
terraform -chdir=infra/env/dev plan -destroy
terraform -chdir=infra/env/dev destroy
```

Revise e confirme a destruição somente se quiser apagar esses recursos. Isso
não remove a aplicação local nem o bucket criado por `resources/s3`.
Os buckets das aplicações não são esvaziados automaticamente: objetos e versões
existentes impedem a exclusão até serem removidos deliberadamente.
O bucket de state tem `prevent_destroy = true`; preserve também os states
locais do bootstrap. Não versione `.env`, credenciais, states ou planos salvos.
