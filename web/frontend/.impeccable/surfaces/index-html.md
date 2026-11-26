---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# / — Biblioteca editorial

Modo: Operate. Escopo: tela principal (`/`) e leitura do resumo (`/resumos/:id`).

## Audience and job

Quem grava reuniões chega para depositar um áudio e, sobretudo, para reencontrar o que já foi dito. A tela inicial responde "o que eu tenho na estante e o que está chegando?"; a leitura responde "o que foi dito e decidido?", em três profundidades. Ação principal: enviar um áudio. Ação secundária: abrir um resumo.

## Constraints

- Interface em pt-BR, sem login, sem gravação ao vivo.
- Dados de demonstração são sintéticos e precisam ser rotulados como tal.
- Referência visual fornecida: violeta/lavanda, menta para conclusão, superfícies macias, tipografia amigável. Estrutura de dashboard recusada por instrução explícita.

## Direction contract

THESIS: uma biblioteca de reuniões que se lê como índice de conversas, não como dashboard. Recusa a sidebar, os cartões de métrica e a coluna de widgets das referências, mantendo delas o violeta/lavanda, a menta e a voz próxima.

OWN-WORLD: papel lavanda #F7F5FB, tinta #191524, violeta #5B21B6 nas ações e no fio do tempo, menta #0F7B66 na conclusão. Literata nos títulos e na leitura, Schibsted Grotesk nos controles e metadados. Filetes de 1px, superfícies de 16px sem sombra, uma única faixa de aquisição contornada; a assinatura é um fio de forma de onda que se desenha e vira a trilha de processamento.

STORY: o visitante vê as reuniões como catálogo, deposita um áudio em um movimento e abre qualquer entrada para ler na profundidade que precisa — breve, médio ou transcrição completa.

FIRST VIEWPORT: coluna central de 1200px; masthead com marca, busca e o botão 'Enviar áudio'; abaixo, a faixa de aquisição em largura total (título à esquerda, forma de onda à direita); em seguida o cabeçalho do índice com contagem e filtros, e as três primeiras linhas visíveis a 1440×900. A ação primária fica dentro da faixa.

FORM: biblioteca editorial, primeira da lista ordenada. seed: none (pinned) — "Clima visual das refs" + "Biblioteca editorial".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Memorable moment

O fio de forma de onda da faixa de aquisição: desenha-se na entrada, responde ao arrastar um arquivo e se transforma na trilha Recebido → Transcrito → Resumido durante o envio.

## Unresolved

- API real ainda incompleta; o envio opera em demonstração local até `VITE_API_URL` existir.
- Limite de tamanho de arquivo e política de retenção não definidos.
