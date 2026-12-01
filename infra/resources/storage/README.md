# Storage das aplicações

Módulo compartilhado por `infra/env/dev` (Floci) e `infra/env/prod` (AWS).
Herda o provider e as tags `IaC` e `Environment` do ambiente. Não configura
backend, bucket de state, CloudFront, website S3 ou políticas IAM/bucket.

| Finalidade | Prefixo do nome | Conteúdo |
| --- | --- | --- |
| `frontend` | `explicai-frontend-<ambiente>-` | Build React para futura origem privada do CloudFront |
| `mobile` | `explicai-mobile-<ambiente>-` | APKs Android |
| `media` | `explicai-media-<ambiente>-` | Áudio e vídeo do backend; criação opcional |

O `bucket_prefix` permite que o provider gere um sufixo único sem consultar STS
nem exigir account ID no Floci. O nome completo só é conhecido após o apply,
fica persistido no state e é exposto nos outputs. Alterar o ambiente substitui
os buckets; preserve o state e revise o plano antes de aplicar.

Todos os buckets têm os quatro controles de Public Access Block habilitados,
Object Ownership `BucketOwnerEnforced` (ACLs desabilitadas) e criptografia padrão
SSE-S3 `AES256`, sem chave KMS adicional. A configuração de propriedade segue a
[recomendação do S3 para manter ACLs desabilitadas](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html).

O versionamento está habilitado nos três buckets para recuperar builds, APKs e
mídia sobrescritos ou excluídos. Não há expiração automática: versões antigas
continuam ocupando espaço e gerando custos na AWS. `force_destroy = false`
impede que Terraform esvazie buckets durante uma exclusão; para destruí-los,
é necessário remover deliberadamente objetos, versões e delete markers.

## Uso nos ambientes

Os ambientes já chamam este módulo com `environment = var.explica-ai-env`.
Por padrão, são criados os três buckets. Se o backend não utilizar S3, configure
no `terraform.tfvars` do ambiente antes do apply:

```hcl
create_media_bucket = false
```

Desabilitar mídia após criá-la propõe excluir seu bucket; revise o plano.
Os recursos dos outros dois buckets mantêm seus endereços no state.

Após o bootstrap e autenticação descritos no [guia de infraestrutura](../../README.md),
execute a partir da raiz do repositório:

```sh
terraform -chdir=infra/env/dev init
terraform -chdir=infra/env/dev plan
terraform -chdir=infra/env/dev apply
terraform -chdir=infra/env/dev output -json storage_buckets
```

Para AWS, use os mesmos comandos com `infra/env/prod` e credenciais reais.
O output é um mapa por finalidade com `name`, `arn` e `regional_domain_name`.
Exemplo de consulta do nome do frontend, após o apply:

```sh
terraform -chdir=infra/env/dev output -json storage_buckets | jq -r '.frontend.name'
```

O domínio regional exposto é uma referência para integrações futuras; os objetos
permanecem privados. A distribuição CloudFront e suas permissões serão
configuradas em outra etapa. APKs e mídia também exigirão uma integração
autorizada para upload e download.

## Validação

Após inicializar o módulo, os testes de plano usam um provider simulado, sem
credenciais ou acesso AWS:

```sh
terraform -chdir=infra/resources/storage init
terraform -chdir=infra/resources/storage validate
terraform -chdir=infra/resources/storage test
```

Cobrem segurança, versionamento, nomes por ambiente, mídia opcional e rejeição
de ambientes diferentes de `dev` e `prod`.

Com Floci disponível em `http://localhost:4566`, execute explicitamente o teste
de integração. Ele usa credenciais `test`, cria três buckets temporários e os
remove ao terminar, sem utilizar o state dos ambientes:

```sh
terraform -chdir=infra/resources/storage test -test-directory=integration
```
