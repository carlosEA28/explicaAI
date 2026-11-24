# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Público generalista: qualquer pessoa com uma gravação longa em áudio. Não há nicho fixo nem persona segmentada; o uso é individual, sem login. Situações típicas incluem reuniões gravadas, aulas e videoaulas, entrevistas e podcasts.

## Product Purpose

O ExplicaAI recebe um áudio longo, transcreve com IA e devolve um resumo em camadas — título sugerido, descrição, resumo breve, resumo médio e texto completo organizado. O objetivo é permitir entender o conteúdo sem ouvir o áudio inteiro. Sucesso significa que o usuário sai com o que precisa — contexto, decisões, ideias — no nível de detalhe que escolher, sem reassistir ou reouvir.

## Positioning

A profundidade da leitura é escolhida pelo usuário: o mesmo áudio gera um resumo breve, um resumo médio, o texto completo normalizado e metadados (título e descrição). O produto não entrega apenas transcrição nem um único resumo fixo; ele oferece camadas de detalhe para o mesmo conteúdo.

## Operating Context

- Upload de arquivo no app web (arrastar/selecionar).
- Processamento assíncrono: cada resumo tem status e progresso; o usuário acompanha enquanto a IA trabalha.
- Biblioteca: lista de resumos, detalhe de um resumo (texto completo e resumos) e exclusão.
- Interface em português (pt-BR), sem login ou contas hoje.
- App web e app mobile são o mesmo produto: mesma marca e mesmas funcionalidades.
- Uso individual; nenhum fluxo colaborativo ou compartilhamento foi definido.

## Capabilities and Constraints

- Entrada: arquivos mp3, mp4, mpeg, mpga, wav, m4a e webm.
- Transcrição via OpenAI Whisper; resumos e normalização do texto via ChatGPT (API OpenAI).
- API em Go (Echo) com endpoints previstos: `POST /upload`, `GET /summaries`, `GET /summaries/:id`, `DELETE /summaries/:id`. A implementação atual ainda tem TODOs; os contratos podem mudar.
- Persistência em Postgres (tabela `summaries`) com título, descrição, resumo breve, resumo médio, progresso, status e texto completo.
- Áudios longos (1h ou mais) são caso de uso central; o processamento leva tempo e o progresso assíncrono faz parte da experiência.
- Em aberto: limites de tamanho/duração de arquivo, autenticação/contas, preço ou monetização, metas de retenção e suporte a idiomas além de pt-BR.
- Os formatos e limites técnicos valem para o produto inteiro (web e mobile).

## Brand Commitments

- Nome: ExplicaAI.
- Não há logo, paleta, tipografia ou identidade visual definidos. A interface web atual é o template padrão do Vite e não representa a marca.

## Evidence on Hand

- Nenhum depoimento, cliente, benchmark, preço ou case real disponível.
- Nenhum asset de marca (logo, ícone, imagens) além dos placeholders do template.
- Trabalho futuro não deve fabricar prova social, métricas, depoimentos ou parcerias.

## Product Principles

1. A profundidade é escolhida pelo usuário: sempre ofereça breve, médio e completo.
2. Respeite o tempo de quem já ouviu demais: a interface deve levar à resposta rapidamente.
3. Transparência no processamento: áudios longos demoram; status e progresso sempre visíveis.
4. Simplicidade radical: um upload, nenhum cadastro, sem configuração.
5. Português primeiro: textos de interface e conteúdo gerado em pt-BR.
